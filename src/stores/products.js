import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Wireless Headphone jbl',
            price: 7000,
            description: 'It features the renowned JBL Pure Bass sound, which can be found in the most famous venues all around the world.',
            long_description: 'The JBL Tune 510BT headphones let you stream powerful JBL Pure Bass sound with no strings attached. Easy to use, these headphones provide up to 40 hours of pure pleasure and an extra 2 hours of battery with just 5 minutes of power with the USB-C charging cable.',
            image: '/image/jesus-audon-hialgo-kU93eEHnPps-unsplash.jpg',
            brand: 'JBL',
            quantity: 10
        },
         {
            name: 'Bluetooth speaker jbl',
            price: 20000,
            description: 'play your music as anytime',
            long_description: 'It features the renowned JBL Pure Bass sound, which can be found in the most famous venues all around the world',
            image: '/image/daniel-pam-vRn9QYB2AqI-unsplash.jpg',
            brand: 'JBL',
            quantity: 5
        },
        {
            name: 'PS5 Console',
            price: 75000,
            description: 'play anytime you want as victory video game from now',
            long_description: 'The PlayStation 5 (PS5) is a home video game console by Sony that offers next-generation gameplay with features like an ultra-fast SSD for rapid loading, 4K graphics, and high frame rates.',
            image: '/image/martin-katler-caNzzoxls8Q-unsplash.jpg',
            brand: 'PS5',
            quantity: 5
        },
        {
            name: 'Xbox serie',
            price: 65000,
            description: 'play anytime you want as victory video game from now',
            long_description: 'Xbox is a video gaming brand that consists of four main home video game console lines, as well as applications (games), the streaming service Xbox Cloud Gaming, and online services such as the Xbox network and Xbox Game Pass',
            image: '/image/billy-freeman-DPOdCl4bGJU-unsplash.jpg',
            brand: 'Xbox',
            quantity: 5
        },

       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})