<template>
    <div class="contacts">
        <h1>お問い合わせ</h1>
        <form @submit.prevent="submitForm">
            <div>
                <label for="name">名前:</label>
                <input type="text" id="name" v-model="form.name" required>
            </div>
            <div>
                <label for="email">メールアドレス:</label>
                <input type="email" id="email" v-model="form.email" required>
            </div>
            <div>
                <label for="message">メッセージ:</label>
                <textarea id="message" v-model="form.message" required></textarea>
            </div>
            <button type="submit">送信</button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'ContactsCorrespondence',
    data() {
        return {
            form: {
                name: '',
                email: '',
                message: ''
            }
        };
    },
    methods: {
        submitForm() {
            // フォームデータを送信するロジックをここに追加します
            console.log('フォームが送信されました:', this.form);
            // フォームをリセット
            this.form.name = '';
            this.form.email = '';
            this.form.message = '';
        }
    }
};
</script>

<style scoped>
.contacts {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 5px;
}
.contacts h1 {
    text-align: center;
}
.contacts form div {
    margin-bottom: 15px;
}
.contacts label {
    display: block;
    margin-bottom: 5px;
}
.contacts input,
.contacts textarea {
    width: 100%;
    padding: 8px;
    box-sizing: border-box;
}
.contacts button {
    display: block;
    width: 100%;
    padding: 10px;
    background-color: #007BFF;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}
.contacts button:hover {
    background-color: #0056b3;
}
</style>