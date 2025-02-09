<!-- filepath: src/components/Login.vue -->
<template>
    <div id="container">
        <form @submit.prevent="login">
        <h1>ログイン画面</h1>
        <div>
            <label for="email">メールアドレス</label>
        </div>
        <div>
            <input type="email" v-model="email" id="email" required>
        </div>
        <div>
            <label for="password">パスワード</label>
        </div>
        <div>
            <input type="password" v-model="password" id="password" required>
        </div>
        <button type="submit">ログイン</button>
        </form>
    </div>
    <div>
        <router-link to="/register">アカウントをお持ちでない方はこちらより登録してください。</router-link>
    </div>
</template>
  
<script>
export default {
name: 'LoginView',
data() {
    return {
    email: '',
    password: ''
    };
},
// ログインボタンがクリックされたときの処理
methods: {
    login() {
    // ここで認証ロジックを追加
    const isAuthenticated = true; // 認証成功と仮定
    if (isAuthenticated) {
        this.$router.push({ name: 'Home' });
    } else {
        alert('ログインに失敗しました');
    }
    }
}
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
    /* border-radius: 8px; */
}
</style>