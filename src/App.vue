<script setup>
import PortfolioHero from './components/PortfolioHero.vue';
import ProjectList from './components/ProjectList.vue';
import PortfolioInfo from './components/PortfolioInfo.vue';
</script>

<template lang="pug">
.container
  PortfolioHero
  main
    ProjectList
    PortfolioInfo
</template>
