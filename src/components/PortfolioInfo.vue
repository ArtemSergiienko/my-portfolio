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
  .about-heading
    h2 {{ links.about }}
    picture.portrait
      img(src="@/assets/images/portrait.webp" alt="" width="640" height="640" loading="lazy")
  div
    p {{ translate('С 2019 года разрабатываю сайты и веб-приложения. Делаю адаптивную вёрстку, настраиваю CSS-анимации и проверяю интерфейсы в разных браузерах. Среди моих работ — сервис прогноза погоды для Килиманджаро, сайты жилых комплексов и другое.', 'I have been building websites and web apps since 2019. I create responsive layouts, animate interfaces with CSS and test them across browsers. My work includes a weather service for Kilimanjaro, residential property websites and other projects.') }}
    ul
      li(v-for="skill in ['Vue', 'JavaScript (ES6)', translate('React · небольшой опыт', 'React · limited experience'), 'HTML5', 'CSS3', 'Sass / SCSS', 'SVG', 'Webpack', 'Git']" :key="skill") {{ skill }}
section#experience.info
  h2 {{ translate('Опыт работы', 'Experience') }}
  div
    article
      small {{ translate('Январь 2021 — настоящее время', 'January 2021 — Present') }}
      h3 Antonov group
      span {{ translate('Фронтенд-разработчик · Полная занятость', 'Frontend Developer · Full-time') }}
    article
      small {{ translate('Январь 2019 — январь 2021', 'January 2019 — January 2021') }}
      h3 Rocket Science
      span {{ translate('Фронтенд-разработчик · Полная занятость', 'Frontend Developer · Full-time') }}
section.info
  h2 {{ translate('Образование', 'Education') }}
  article
    small 2010 — 2014
    h3 ДФ УГУФМТ
    span {{ translate('Бакалавр по специальности «Финансы и кредит»', 'Bachelor’s degree in Finance and Credit') }}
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
article
  font-size: clamp(17px, 1.5vw, 21px)
  small
    opacity: .75
    font-variant-numeric: tabular-nums
  h3
    margin: 10px 0 6px
    font-size: clamp(26px, 2.6vw, 38px)
    letter-spacing: -.03em
  & + article
    margin-top: 32px
    padding-top: 32px
    border-top: 1px solid var(--line)
.portrait
  display: block
  width: min(75%, 240px)
  margin-top: 24px
  img
    display: block
    width: 100%
    height: auto
    aspect-ratio: 1
    object-fit: cover
    border-radius: 24px

+max-w(780)
  .about-heading
    display: flex
    align-items: center
    justify-content: space-between
  .portrait
    width: 88px
    margin-top: 0
    img
      border-radius: 50%
</style>
