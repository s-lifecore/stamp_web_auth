<template>
    <div id="container">
        <form @submit.prevent="validatePasswords">
            <h1>新規登録画面</h1>
            <label for="email">メールアドレス</label>
            <input type="email" v-model="email" id="email" required>
            <label for="password">パスワード</label>
            <input type="password" v-model="password" id="password" required>
            <label for="confirm_password">パスワード確認</label>
            <input type="password" v-model="confirmPassword" id="confirm_password" required>
            <button type="submit">登録</button>
        </form>
        <a href="login.html">アカウントをお持ちの方はこちらよりログインしてください。</a>
    </div>
</template>

<script>
export default {
  name: 'SignupView',
  data() {
    return {
      email: '',
      password: '',
      confirmPassword: ''
    };
  },
  methods: {
    validatePasswords() {
      if (this.password !== this.confirmPassword) {
        alert('パスワードが一致しません');
        return false;
      }

      if (!this.email.includes("@example.com")) {
        alert('メールアドレスが正しくありません');
        return false;
      }

      window.location.href = "index.html";
      return true;
    }
  }
};
</script>

<style scoped>
#container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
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
}
</style>