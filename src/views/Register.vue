<template>
  <div id="container">
    <form @submit.prevent="registerUser">
      <h1>新規登録画面</h1>
      <label for="email">メールアドレス</label>
      <input type="email" v-model="email" id="email" required />
      <label for="password">パスワード</label>
      <input type="password" v-model="password" id="password" required />
      <label for="confirm_password">パスワード確認</label>
      <input type="password" v-model="confirmPassword" id="confirm_password" required />
      <button type="submit">登録</button>
    </form>
    <router-link to="/login" class="login-link">アカウントをお持ちの方はこちらよりログインしてください。</router-link>
  </div>
</template>

<script>
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

export default {
  name: "SignupView",
  data() {
    return {
      email: "",
      password: "",
      confirmPassword: "",
    };
  },
  methods: {
    async registerUser() {
      if (this.password !== this.confirmPassword) {
        alert("パスワードが一致しません");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.email)) {
        alert("メールアドレスが正しくありません");
        return;
      }

      const auth = getAuth();

      try {
        await createUserWithEmailAndPassword(auth, this.email, this.password);
        alert("登録成功");
        this.$router.push({ name: "Home" });
      } catch (error) {
        alert("登録に失敗しました: " + error.message);
      }
    },
  },
};
</script>

<style scoped>
#container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: max-content;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 300px;
  padding: 20px;
  background-color: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  margin: 10px;
}

.login-link {
  margin-top: 10px;
  color: blue;
  text-decoration: underline;
}
</style>
