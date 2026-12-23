import { computed, ref, watch } from 'vue';

const english = ref(localStorage.getItem('language') === 'en');

watch(english, value => {
  const language = value ? 'en' : 'ru';
  document.documentElement.lang = language;
  document.title = value ? 'Artem Serhiienko — Frontend Developer' : 'Артем Сергиенко — Frontend Developer';
  localStorage.setItem('language', language);
}, { immediate: true });

export function useLanguage() {
  const translate = (ru, en) => english.value ? en : ru;
  const links = computed(() => ({
    portfolio: translate('Проекты', 'Projects'),
    about: translate('Обо мне', 'About'),
    footer: translate('Контакты', 'Contact'),
  }));

  return { english, translate, links };
}
