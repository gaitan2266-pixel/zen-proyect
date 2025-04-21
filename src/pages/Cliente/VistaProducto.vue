<template>
  <q-card class="q-pa-md q-my-md">
    <div class="row no-wrap">
      <!-- Imagen del producto -->
      <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <q-img fit="cover" :src="product.image" class="product-image"></q-img>
      </div>
      <!-- Información del producto -->
      <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <div class="text-h6">{{ product.title }}</div>
        <div class="row items-center q-my-sm">
          <q-rating v-model="product.rating" max="5" size="20px" color="yellow" readonly icon="star_border" />
          <div class="q-ml-sm">{{ product.reviews }} reviews</div>
        </div>
        <div class="text-body1 text-grey-7">{{ product.purchased }} bought in past month</div>
        <div class="text-h5 text-bold text-blue q-my-sm">${{ product.price }}</div>
        <div class="text-body2 text-line-through text-grey-6">List: ${{ product.listPrice }}</div>
        <div class="text-body1 text-positive q-my-sm">{{ product.shipping }}</div>
        <div class="text-body1 q-my-sm">FREE delivery {{ product.deliveryDate }}</div>
        <q-btn label="Add to cart" color="primary" class="q-mt-md" @click="addToCart"></q-btn>
        <div class="q-my-md">
          <div>More Buying Choices</div>
          <div>{{ product.otherPrices }}</div>
        </div>
        <div class="row q-my-sm">
          <div v-for="(color, index) in product.colors" :key="index" class="color-circle"
            :style="{ backgroundColor: color }"></div>
        </div>
      </div>
    </div>
  </q-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { QCard, QImg, QRating, QBtn } from 'quasar';

export default defineComponent({
  name: 'ProductView',
  components: {
    QCard,
    QImg,
    QRating,
    QBtn
  },
  setup() {
    const product = ref({
      image: "https://images.pexels.com/photos/392018/pexels-photo-392018.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", // Reemplazar con la ruta real de la imagen
      title: 'Razer BlackShark V2 X Gaming Headset: 7.1 Surround Sound - 50mm Drivers - Memory Foam Cushion - for PC, Mac, PS4, PS5',
      rating: 4.5,
      reviews: 17448,
      purchased: 3000,
      price: 39.99,
      listPrice: 59.99,
      shipping: 'Amazon Music offer with this purchase',
      deliveryDate: 'Wed, Jul 3 to Colombia',
      otherPrices: '$31.31 (13 used & new offers)',
      colors: ['#000000', '#808080', '#008000', '#FF00FF']
    });

    const addToCart = () => {
      // Lógica para añadir el producto al carrito
      console.log('Producto añadido al carrito');
    };

    return {
      product,
      addToCart
    };
  }
});
</script>

<style scoped>
.product-image {
  max-width: 100%;
  height: auto;
}

.color-circle {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin-right: 8px;
}
</style>
