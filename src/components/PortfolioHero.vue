<script setup>
import { useLanguage } from '@/composables/useLanguage';

const { english, translate, links } = useLanguage();
</script>

<template lang="pug">
header#intro
  .bar
    a.bar__logo(href="#intro" aria-label="Artem Serhiienko")
      img(src="/mark.svg" alt="" width="40" height="40")
    nav
      a(v-for="(label, id) in links" :key="id" :href="'#' + id") {{ label }}
    button.bar__lang(@click="english = !english" :aria-label="translate('Switch to English', 'Перейти на русский')")
      span(:class="{ active: !english }") RU
      |  / 
      span(:class="{ active: english }") EN
  .hero
    picture.hero__background
      source(srcset="@/assets/images/layers.webp" type="image/webp")
      img(src="@/assets/images/layers.webp" alt="" fetchpriority="high")
    .hero__role Frontend Developer · {{ translate('34 года', '34 years old') }}
    h1 {{ translate('Артем', 'Artem') }}
      br
      | {{ translate('Сергиенко', 'Serhiienko') }}
    a.button(href="#portfolio") {{ translate('Смотреть проекты', 'View projects') }}
      span(aria-hidden="true") ↓
</template>

<style lang="sass" scoped>
@use "@/styles/mixins/media" as *

.bar, nav
  display: flex
  align-items: center

.bar
  justify-content: space-between
  height: clamp(74px, 7vw, 100px)
  font-size: 16px
  font-weight: 700
  &__logo
    display: flex
    border-radius: 6px
    &:focus-visible
      outline-offset: 4px
  &__lang
    font-size: 14px
    color: #657874
    .active
      color: var(--ink)

nav
  gap: clamp(16px, 3vw, 48px)

.hero
  padding: clamp(62px, 7vw, 104px) 6%
  border-radius: 28px
  position: relative
  isolation: isolate
  overflow: hidden
  &__background, &__background::after
    position: absolute
    inset: 0
  &__background
    z-index: -1
    img
      width: 100%
      height: 100%
      object-fit: cover
      object-position: 65% center
    &::after
      content: ''
      background: linear-gradient(90deg, #e6eee6 3%, rgba(230,238,230,.8) 41%, transparent 59%)
  &__role
    display: flex
    align-items: center
    gap: 12px
    font-size: 14px
    font-weight: 700
    text-transform: uppercase
    letter-spacing: .13em
    &::before
      content: ''
      background: var(--accent)
      width: 32px
      height: 2px

h1
  font-size: clamp(62px, 8.3vw, 116px)
  letter-spacing: -.065em
  line-height: .96
  margin: 26px 0 42px

+max-w(720)
  .bar
    font-size: 14px
    &__logo
      font-size: 26px
    &__lang
      font-size: 12px
  nav
    gap: 12px
  .hero
    padding: 42px 7% 256px
    border-radius: 20px
    &__background img
      position: absolute
      bottom: 0
      height: 264px
      object-position: 100% center
    &__background::after
      background: linear-gradient(#e6eee6 calc(100% - 265px), transparent calc(100% - 206px))
    &__role
      font-size: 12px
  h1
    font-size: 14vw
    margin: 20px 0 30px

+max-w(390)
  nav a:nth-child(2)
    display: none
</style>

