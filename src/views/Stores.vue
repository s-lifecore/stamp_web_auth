<template>
    <div class="store-edit">
        <h1>店舗情報の修正</h1>
        <form @submit.prevent="updateStore">
            <div>
                <label for="name">店舗名:</label>
                <input type="text" v-model="store.name" id="name" required />
            </div>
            <div>
                <label for="address">住所:</label>
                <input type="text" v-model="store.address" id="address" required />
            </div>
            <div>
                <label for="phone">電話番号:</label>
                <input type="text" v-model="store.phone" id="phone" required />
            </div>
            <button type="submit">更新</button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'StoreEdit',
    data() {
        return {
            store: {
                name: '',
                address: '',
                phone: ''
            }
        };
    },
    methods: {
        updateStore() {
            // Implement the logic to update the store information
            console.log('Store updated:', this.store);
        }
    }
};
</script>

<style scoped>
.store-edit {
    max-width: 600px;
    margin: 0 auto;
}
.store-edit form {
    display: flex;
    flex-direction: column;
}
.store-edit form div {
    margin-bottom: 1em;
}
.store-edit form label {
    margin-bottom: 0.5em;
}
.store-edit form input {
    padding: 0.5em;
    font-size: 1em;
}
.store-edit form button {
    padding: 0.5em;
    font-size: 1em;
    cursor: pointer;
}
</style>