<template>
  <Header/>
  <Navbar/>
  <RealtimeNotification/>
  <main>
    <RouterView />
  </main>
  <Footer/>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue'
import Navbar from '@/components/Navbar.vue'
import RealtimeNotification from '@/components/RealtimeNotification.vue'
import Footer from '@/components/Footer.vue'
</script>