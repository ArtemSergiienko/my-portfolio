<script setup>
import { ref } from 'vue';
import { useLanguage } from '@/composables/useLanguage';

const props = defineProps({
  project: { type: Object, required: true },
});

const { translate } = useLanguage();
const dialog = ref(null);
const zoomed = ref(false);
const webp = new URL(`../assets/images/${props.project.image}.webp`, import.meta.url).href;
</script>

<template lang="pug">
component.project(
  :is="project.url ? 'a' : 'button'"
  v-bind="project.url ? { href: project.url, target: '_blank', rel: 'noopener noreferrer' } : { type: 'button', 'aria-haspopup': 'dialog' }"
  @click="dialog?.showModal()"
)
  picture.project__preview
    source(:srcset="webp" type="image/webp")
    img(:src="webp" alt="" loading="lazy")
  span.project__title
    | {{ project.name }}
    span.icon(v-if="project.url" aria-hidden="true") ↗
    svg.icon(v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true")
      circle(cx="10" cy="10" r="7")
      path(d="M15 15L22 22M10 6v8M6 10h8")
dialog(v-if="!project.url" ref="dialog" :aria-label="project.name" @close="zoomed = false" @click.self="dialog.close()")
  button.close(:aria-label="translate('Закрыть', 'Close')" @click="dialog.close()") ×
  .viewer
    button.zoom(:class="{ zoomed }" :aria-pressed="zoomed" @click="zoomed = !zoomed")
      picture
        source(:srcset="webp" type="image/webp")
        img(:src="webp" :alt="project.name" loading="lazy")
</template>

<style lang="sass" scoped>
dialog
  padding: 0
  border: none
  background: transparent
  max-width: 96vw
  max-height: 96dvh
  &::backdrop
    background: #051514df

.viewer
  overflow: auto
  max-height: calc(96dvh - 52px)

.zoom
  display: block
  cursor: zoom-in
  picture
    display: block
  &.zoomed img
    max-width: none
    max-height: none
    cursor: zoom-out
  img
    display: block
    max-width: 96vw
    max-height: calc(96dvh - 52px)
    border-radius: 10px

.close
  display: block
  margin: 0 0 8px auto
  width: 44px
  height: 44px
  background: white
  border-radius: 50%
  font-size: 30px

:global(html:has(dialog[open]))
  overflow: hidden


.project
  text-align: left
  &:is(button)
    cursor: zoom-in
  &__preview
    display: block
    cursor: inherit
    border-radius: 18px
    overflow: hidden
    background: #e6eee6
    aspect-ratio: 1.9
  img
    display: block
    width: 100%
    height: 100%
    object-fit: cover
    object-position: top
  &__title
    display: flex
    align-items: center
    gap: 12px
    margin-top: 14px
    font-size: clamp(20px, 2vw, 28px)
    letter-spacing: -.03em
    font-weight: 700
  .icon
    margin-left: auto
@media (prefers-reduced-motion: no-preference)
  img
    transition: transform .45s
  .project:hover img
    transform: scale(1.035)
</style>


