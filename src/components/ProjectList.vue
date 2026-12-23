<script setup>
import { ref } from 'vue';
import ProjectCard from './ProjectCard.vue';
import { projects } from '@/fixtures/projects';
import { useLanguage } from '@/composables/useLanguage';

const { links, translate } = useLanguage();
const expanded = ref(false);
const initialCount = 6;
</script>

<template lang="pug">
section#portfolio.projects
  h2 {{ links.portfolio }}
    sup {{ projects.length }}
  .projects__grid
    ProjectCard(
      v-for="project in projects.slice(0, expanded ? projects.length : initialCount)"
      :key="project.image"
      :project="project"
    )
  button.button(v-if="!expanded" @click="expanded = true")
    | {{ translate('Показать ещё', 'Show more') }}
    span +{{ projects.length - initialCount }}
</template>

<style lang="sass" scoped>
@use "@/styles/mixins/media" as *

.projects
  &__grid
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: 42px 28px
    margin-top: 36px
    +max-w(720)
      grid-template-columns: 1fr
      gap: 28px
      margin-top: 24px

sup
  margin-left: 12px
  font-size: .38em
  vertical-align: top
  color: var(--accent)
  letter-spacing: 0

.button
  display: flex
  margin: 40px auto 0
</style>
