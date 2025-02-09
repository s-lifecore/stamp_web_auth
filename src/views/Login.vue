<template>
    <div id="container">
        <form @submit.prevent="login">
            <h1>ログイン画面</h1>
            <div>
                <label for="email">メールアドレス</label>
            </div>
            <div>
                <input type="email" v-model="email" id="email" required />
            </div>
            <div>
                <label for="password">パスワード</label>
            </div>
            <div>
                <input type="password" v-model="password" id="password" required />
            </div>
            <button type="submit">ログイン</button>
        </form>
        <router-link to="/register" class="register-link">アカウントをお持ちでない方はこちらより登録してください。</router-link>
    </div>
</template>

<script>
    import { signInWithEmailAndPassword } from "firebase/auth";
    import { doc, getDoc } from "firebase/firestore";
    import { auth, db } from "@/firebase";

    export default {
    name: "LoginView",
    data() {
        return {
        email: "",
        password: "",
        };
    },
    methods: {
        async login() {
        try {
            // Firebaseでログイン
            const userCredential = await signInWithEmailAndPassword(auth, this.email, this.password);
            const user = userCredential.user;

            // Firestoreで管理者確認
            const userDoc = await getDoc(doc(db, "organizations/app_creator/members", user.uid));
            
            if (userDoc.exists() && userDoc.data().role === ("admin" || "creator" )) {
            this.$router.push({ name: "AdminDashboard" });
            } else {
            this.$router.push({ name: "Home" });
            }
        } catch (error) {
            alert("ログインに失敗しました: " + error.message);
        }
        },
    },
    };
</script>

<style scoped>
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    align-items: center;
    text-align: center;
}

#container {
    margin: 10px auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 300px;
    padding: 20px;
    background-color: white;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    margin: 10px;
    /* border-radius: 8px; */
}

.register-link {
    margin-top: 10px;
    color: blue;
    text-decoration: underline;
}
</style>