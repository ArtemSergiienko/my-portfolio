<script setup>
import { useLanguage } from '@/composables/useLanguage';

const { links, translate } = useLanguage();
const profiles = {
  GitHub: 'https://github.com/ArtemSergiienko',
  LinkedIn: 'https://linkedin.com/in/artem-serghiienko-5218ab193/',
  Instagram: 'https://www.instagram.com/temjqeeee/',
};
</script>

<template lang="pug">
section#about.info
  h2 {{ links.about }}
  div
    p {{ translate('Разрабатываю сайты и веб-приложения. Среди моих работ — сервис прогноза погоды для Килиманджаро, сайты жилых комплексов и календарь на Vue.', 'I build websites and web apps. My work includes a weather service for Kilimanjaro, residential property websites and a calendar built with Vue.') }}
    ul
      li(v-for="skill in ['Vue', 'JavaScript', 'HTML', 'CSS', 'Git']" :key="skill") {{ skill }}
footer#footer.info
  h2 {{ links.footer }}
  .profiles
    a(v-for="(url, name) in profiles" :key="name" :href="url" target="_blank" rel="noopener noreferrer") {{ name }} ↗
  a.top(href="#intro") ↑ {{ translate('Наверх', 'Back to top') }}
</template>

<style lang="sass" scoped>
@use "@/styles/mixins/media" as *

.info
  border-top: 1px solid var(--line)
  padding-top: 44px
  display: grid
  grid-template-columns: 2fr 3fr
  gap: 32px
  +max-w(780)
    grid-template-columns: 1fr
    padding-top: 32px

p
  font-size: clamp(22px, 2.2vw, 32px)
  letter-spacing: -.025em

ul, .profiles
  display: flex
  flex-wrap: wrap
  gap: 10px
  align-items: center

ul
  margin: 28px 0 0
  padding: 0
  list-style: none

li
  border: 1px solid var(--line)
  border-radius: 24px
  padding: 7px 16px
  font-size: 16px

.profiles
  gap: 24px
  font-weight: 700
  font-size: clamp(18px, 2vw, 26px)

.top
  padding: 24px 0 48px
  font-size: 16px
</style>
