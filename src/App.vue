<script setup>
import { RouterView } from 'vue-router'
import NavBar from './Components/Navbar.vue' // import the NavBar
</script>


<template>
 <v-app>
   <NavBar/> 
   <v-main>
     <RouterView />   
   </v-main>
 </v-app>
</template>
