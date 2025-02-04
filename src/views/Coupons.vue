<template>
  <div class="coupon-form">
    <h1>クーポン内容を入力</h1>
    <form @submit.prevent="submitForm">
      <!-- 固定情報（店舗名・商品名） -->
      <div class="form-group">
        <label for="store_name">店舗名</label>
        <input type="text" id="store_name" v-model="coupon.store_name" readonly />
      </div>
      <div class="form-group">
        <label for="product_name">商品名</label>
        <input type="text" id="product_name" v-model="coupon.product_name" readonly />
      </div>

      <!-- 可変情報（割引額・利用期限・適用条件） -->
      <div class="form-group">
        <label for="discount">割引額</label>
        <input type="text" id="discount" v-model="coupon.discount" required />
      </div>
      <div class="form-group">
        <label for="expiry">有効期限</label>
        <input type="date" id="expiry" v-model="coupon.expiry" required />
      </div>
      <div class="form-group">
        <label for="conditions">適用条件</label>
        <textarea id="conditions" v-model="coupon.conditions" required></textarea>
      </div>

      <button type="submit">送信</button>
    </form>
  </div>
</template>

<script>
import { db } from '@/firebase'; // Firestoreの設定ファイルをインポート
import { collection, addDoc } from 'firebase/firestore';

export default {
  name: 'CouponForm',
  data() {
    return {
      coupon: {
        store_name: 'やきとり 膳', // 固定
        product_name: 'やきとり', // 固定
        discount: '',
        expiry: '',
        conditions: '',
        usage_limit: 1, // 1回のみ利用可能（固定）
      }
    };
  },
  methods: {
    async submitForm() {
      try {
        const docRef = await addDoc(collection(db, 'coupons'), this.coupon);
        console.log('クーポンが追加されました: ', docRef.id);
        alert('クーポンが正常に追加されました');
      } catch (error) {
        console.error('クーポン追加エラー: ', error);
        alert('クーポンの追加に失敗しました');
      }
    }
  }
};
</script>

<style scoped>
.coupon-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input,
textarea {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

button {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}
</style>