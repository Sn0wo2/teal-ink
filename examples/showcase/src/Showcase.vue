<script setup lang="ts">
import { NCode, TiButton, TiLogo, TiThemeSwitch, useTiTheme } from '@teal-ink/vue'
import { createCssVariables, themes } from '@teal-ink/vue/tokens'
import tokenCss from '@teal-ink/vue/tokens.css?raw'
import { defineAsyncComponent, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import AccessibilityGuide from './components/AccessibilityGuide.vue'
import IntegrationGuide from './components/IntegrationGuide.vue'
import InteractionGuide from './components/InteractionGuide.vue'
import LayoutGuide from './components/LayoutGuide.vue'
import VisualFoundations from './components/VisualFoundations.vue'
import { useCopy } from './utils/clipboard'

const ComponentWorkshop = defineAsyncComponent(() => import('./components/ComponentWorkshop.vue'))
const chapters = {
  foundations: ['language', 'colors', 'type', 'imagery', 'layout'],
  patterns: ['interaction', 'content', 'accessibility'],
  tasks: ['navigation', 'search', 'selection', 'sync'],
  development: ['start', 'components'],
}
const samples = ['zh-CN', 'en-US', 'de-DE', 'ar-EG'].map(lang => {
  return {
    lang,
    date: new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(Date.UTC(2026, 8, 18)),
    size: new Intl.NumberFormat(lang, { style: 'unit', unit: 'megabyte' }).format(1820.5),
  }
})
const cssExample = `@import '@teal-ink/vue/tokens.css';

.note {
  background: var(--ti-color-surface);
  color: var(--ti-color-text);
  font-family: var(--ti-font-sans);
  line-height: var(--ti-line-height-body);
  padding: var(--ti-space-6);
  border-radius: var(--ti-radius-surface);
}

.note :focus-visible {
  outline: 2px solid var(--ti-color-focus);
  outline-offset: var(--ti-space-1);
}`
const current = ref(location.hash.slice(1) || 'language')
function navigate(event: Event) {
  if (event.target instanceof HTMLSelectElement) location.hash = event.target.value
}
const workshopVisible = ref(new URLSearchParams(location.search).has('component') || location.hash === '#components')
onMounted(() => {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'))
  const visible = new Set<Element>()
  const contents = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    current.value = sections.find(section => visible.has(section))?.id ?? 'language'
  }, { rootMargin: '-112px 0px 0px' })
  for (const section of sections) contents.observe(section)
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      workshopVisible.value = true
      observer.disconnect()
    }
  }, { rootMargin: '800px' })
  const workshop = document.getElementById('components')
  if (workshop && !workshopVisible.value) observer.observe(workshop)
  onBeforeUnmount(() => {
    contents.disconnect()
    observer.disconnect()
  })
})
const { t, locale } = useI18n({ useScope: 'global' })
const copy = useCopy()
const { theme } = useTiTheme()
watchEffect(() => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themes[theme.value].canvas))
</script>

<template>
  <div id="top" class="showcase">
    <a href="#main" class="skip-link">{{ t('showcase.skip') }}</a>
    <header class="site-header">
      <div class="wrap site-header__inner">
        <a href="#top" class="brand" :aria-label="t('showcase.home')">
          <TiLogo :size="28" />
          <span class="brand__name">{{ t('showcase.brand') }}</span>
        </a>
        <span class="doc-title">{{ t('showcase.nav.label') }}</span>
        <div class="site-tools">
          <TiButton round
            :lang="locale === 'en' ? 'zh-CN' : 'en'"
            @click="locale = locale === 'en' ? 'zh-CN' : 'en'"
          >
            {{ t('showcase.language') }}
          </TiButton>
          <TiThemeSwitch />
        </div>
      </div>
    </header>

    <nav class="chapter-picker" :aria-label="t('showcase.nav.label')">
      <label class="wrap">
        {{ t('showcase.nav.contents') }}
        <select :value="current" @change="navigate">
          <optgroup v-for="(links, group) in chapters" :key="group" :label="t(`showcase.nav.${group}`)">
            <option v-for="link in links" :key="link" :value="link">{{ t(`showcase.nav.${link}`) }}</option>
          </optgroup>
        </select>
      </label>
    </nav>
    <div class="wrap layout">
      <nav class="contents" :aria-label="t('showcase.nav.label')">
        <div v-for="(links, group) in chapters" :key="group">
          <p>{{ t(`showcase.nav.${group}`) }}</p>
          <a v-for="link in links" :key="link" :href="`#${link}`" :aria-current="current === link ? 'location' : undefined">
            {{ t(`showcase.nav.${link}`) }}
          </a>
        </div>
      </nav>
      <main id="main" tabindex="-1">
        <section id="language" class="section" aria-labelledby="language-title">
          <header class="section__head">
            <h1 id="language-title">{{ t('showcase.nav.language') }}</h1>
            <p>{{ t('app.description') }}</p>
          </header>
          <div class="anatomy">
            <section v-for="mode in (['light', 'dark'] as const)" :key="mode" :style="createCssVariables(mode)">
              <header><TiLogo :size="24" />{{ t(`showcase.colors.${mode}.title`) }}</header>
              <div>
                <p>{{ t('showcase.guide.collection') }}</p>
                <h3>{{ t('showcase.guide.note') }}</h3>
                <progress :aria-label="t('showcase.guide.progress')" value="3" max="5" />
                <footer>
                  <span>03 / 05</span>
                  <a href="#type">{{ t('showcase.guide.read') }}</a>
                </footer>
              </div>
            </section>
          </div>
          <dl class="decisions">
            <div v-for="role in ['surface', 'text', 'accent']" :key="role">
              <dt><code>--ti-color-{{ role }}</code></dt>
              <dd>{{ t(`showcase.guide.${role}`) }}</dd>
            </div>
          </dl>
          <p>{{ t('showcase.guide.lede') }}</p>
          <div class="command">
            <code>teal-ink.css</code>
            <TiButton variant="text" @click="copy(tokenCss, 'teal-ink.css')">{{ t('showcase.guide.copy') }}</TiButton>
          </div>
          <details class="css-example">
            <summary>{{ t('showcase.guide.css') }}</summary>
            <p>{{ t('showcase.guide.cssHint') }}</p>
            <NCode :code="cssExample" language="css" />
          </details>
        </section>

        <VisualFoundations />
        <LayoutGuide />
        <InteractionGuide />
        <section id="content" class="section" aria-labelledby="content-title">
          <header class="section__head">
            <h2 id="content-title">{{ t('showcase.nav.content') }}</h2>
            <p>{{ t('showcase.content.lede') }}</p>
          </header>
          <article class="rule">
            <h3>{{ t('showcase.content.states') }}</h3>
            <p>{{ t('showcase.content.hint') }}</p>
            <div class="copy-table">
              <div v-for="state in ['empty', 'nothing', 'offline', 'denied']" :key="state">
                <h4>{{ t(`showcase.content.${state}.name`) }}</h4>
                <div>
                  <strong>{{ t(`showcase.content.${state}.title`) }}</strong>
                  <p>{{ t(`showcase.content.${state}.body`) }}</p>
                  <code>{{ t(`showcase.content.${state}.action`) }}</code>
                </div>
                <p>{{ t(`showcase.content.${state}.why`) }}</p>
              </div>
            </div>
          </article>
          <article class="rule">
            <h3>{{ t('showcase.content.locale') }}</h3>
            <p>{{ t('showcase.content.localeHint') }}</p>
            <dl class="translations">
              <div v-for="{ lang, date, size } in samples" :key="lang">
                <dt><code>{{ lang }}</code></dt>
                <dd :lang="lang" dir="auto">{{ date }}</dd>
                <dd :lang="lang" dir="auto">{{ size }}</dd>
              </div>
            </dl>
          </article>
        </section>
        <AccessibilityGuide />
        <section v-for="id in chapters.tasks" :id="id" :key="id" class="section task" :aria-labelledby="`${id}-title`">
          <header class="section__head">
            <h2 :id="`${id}-title`">{{ t(`showcase.nav.${id}`) }}</h2>
            <p>{{ t(`showcase.tasks.${id}.intro`) }}</p>
          </header>
          <ol>
            <li v-for="step in ['first', 'next', 'last']" :key="step">{{ t(`showcase.tasks.${id}.${step}`) }}</li>
          </ol>
          <article v-for="n in 3" :key="n">
            <h3>{{ t(`showcase.tasks.${id}.title${n}`) }}</h3>
            <p>{{ t(`showcase.tasks.${id}.body${n}`) }}</p>
          </article>
          <dl>
            <div v-for="key in ['good', 'bad', 'test']" :key="key">
              <dt>{{ t(`showcase.tasks.${key}`) }}</dt>
              <dd>{{ t(`showcase.tasks.${id}.${key}`) }}</dd>
            </div>
          </dl>
        </section>
        <IntegrationGuide />
        <section id="components" class="section" aria-labelledby="components-title">
          <header class="section__head">
            <h2 id="components-title">{{ t('showcase.nav.components') }}</h2>
            <p>{{ t('showcase.components.lede') }}</p>
          </header>
          <ComponentWorkshop v-if="workshopVisible" />
        </section>
      </main>
    </div>

    <footer class="site-footer">
      <div class="wrap site-footer__inner">
        <p class="site-footer__brand">
          <TiLogo :size="20" />
          <span>{{ t('showcase.footer.note') }}</span>
        </p>
        <nav :aria-label="t('showcase.footer.links')">
          <a href="https://github.com/Sn0wo2/teal-ink-design">GitHub</a>
          <a href="https://www.npmjs.com/package/@teal-ink/vue">npm</a>
          <a href="#top">{{ t('showcase.footer.top') }}</a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
@layer docs-reset {
  main :deep(.section:not(#components) :where(h1, h2, h3, h4, p, dl, dd)),
  main :deep(.section__head > *) { margin: 0; }
}
.showcase {
  --gutter: var(--ti-space-8);
  color: var(--ti-color-text);
  overflow-wrap: anywhere;
}
.wrap {
  width: min(1200px, 100% - 2 * var(--gutter));
  margin-inline: auto;
}

main :deep(code) { font-family: var(--ti-font-mono); }
.skip-link {
  position: fixed;
  top: var(--ti-space-3);
  left: var(--ti-space-3);
  z-index: 20;
  padding: var(--ti-space-3) var(--ti-space-4);
  border: 1px solid var(--ti-color-border-strong);
  border-radius: var(--ti-radius-control);
  background: var(--ti-color-raised);
  color: var(--ti-color-text);
  transform: translateY(calc(-100% - var(--ti-space-6)));

  &:focus { transform: none; }
}
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--ti-color-border);
  background: var(--ti-color-canvas);
}
.site-header__inner {
  display: flex;
  align-items: center;
  gap: var(--ti-space-10);
  min-height: 72px;
}
.brand {
  --ti-logo-accent: var(--ti-palette-teal);

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--ti-space-3);
  min-height: 44px;
  color: var(--ti-color-text);
  text-decoration: none;
}
.brand__name { font: 400 1.25rem / 1 var(--ti-font-serif); }
.chapter-picker { display: none; }
.layout {
  display: grid;
  grid-template-columns: 12rem minmax(0, 1fr);
  gap: var(--ti-space-12);
  align-items: start;
}
.contents {
  position: sticky;
  top: 96px;
  max-height: calc(100dvh - 112px);
  overflow: auto;
  padding-right: var(--ti-space-4);
  border-right: 1px solid var(--ti-color-border);

  div + div { margin-top: var(--ti-space-6); }
  p {
    padding: var(--ti-space-2) var(--ti-space-3);
    font-size: var(--ti-font-size-label);
    color: var(--ti-color-text-secondary);
  }
  a {
    display: flex;
    align-items: center;
    padding-inline: var(--ti-space-3);
    min-height: 44px;
    color: inherit;
    text-decoration: none;
    border-radius: var(--ti-radius-control);
    &:hover { text-decoration: underline; }
    &[aria-current] {
      background: var(--ti-color-selection);
      color: var(--ti-color-on-selection);
      font-weight: 600;
    }
  }
}
main :deep(.rule + .rule) { margin-top: var(--ti-space-8); }
main :deep(.rule) {
  line-height: var(--ti-line-height-body);
  h3 { margin-bottom: var(--ti-space-2); font-size: 1.125rem; }
  > p { max-width: 68ch; }
}
.copy-table, .translations {
  padding-top: var(--ti-space-4);
  > div {
    display: grid;
    grid-template-columns: minmax(7rem, 1fr) 2fr 2fr;
    gap: var(--ti-space-4);
    padding-block: var(--ti-space-4);
    border-block-start: 1px solid var(--ti-color-border);
  }
  code { color: var(--ti-color-accent-text); }
  h4 { font-weight: 500; }
  p { color: var(--ti-color-text-secondary); }
  @media (max-width: 640px) {
    > div { grid-template-columns: minmax(0, 1fr); gap: var(--ti-space-2); }
  }
}
.site-tools {
  margin-left: auto;
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--ti-space-2);
}
.css-example {
  line-height: var(--ti-line-height-body);
  summary { padding-block: var(--ti-space-3); cursor: pointer; }
  p { max-width: 68ch; }
  :deep(.n-code) {
    overflow: auto;
    padding: var(--ti-space-4);
    background: var(--ti-color-surface);
    border-radius: var(--ti-radius-control);
  }
}
.anatomy, .decisions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: var(--ti-space-4);
  margin-bottom: var(--ti-space-6);
}
.anatomy {
  gap: 0;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  overflow: hidden;

  section {
    background: var(--ti-color-canvas);
    color: var(--ti-color-text);
    padding: clamp(1rem, 3vw, 2rem);
  }
  header, footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ti-space-2);
  }
  header { margin-bottom: var(--ti-space-4); --ti-logo-accent: var(--ti-palette-teal); }
  footer { justify-content: space-between; }
  section > div {
    padding: var(--ti-space-6);
    background: var(--ti-color-surface);
    border-radius: var(--ti-radius-surface);
  }
  p, span { color: var(--ti-color-text-secondary); font-size: var(--ti-font-size-label); }
  span { font-family: var(--ti-font-mono); }
  h3 { font: 400 1.5rem / 1.4 var(--ti-font-serif); }
  progress {
    display: block;
    width: 100%;
    height: 6px;
    margin-block: var(--ti-space-6);
    accent-color: var(--ti-color-accent-text);
  }
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding-inline: var(--ti-space-4);
    border-radius: var(--ti-radius-control);
    color: var(--ti-color-on-accent);
    background: var(--ti-color-accent);
    text-decoration: none;
    &:hover { background: var(--ti-color-accent-hover); }
    &:active { background: var(--ti-color-accent-pressed); }
  }
}
.decisions {
  line-height: var(--ti-line-height-body);
  dt { margin-bottom: var(--ti-space-1); color: var(--ti-color-accent-text); }
}
main:focus { outline: none; }
#components { min-height: calc(100svh - 96px); }
h1 { font: 400 clamp(2rem, 4vw, 3rem) / 1.2 var(--ti-font-serif); }
#language > p { max-width: 68ch; line-height: var(--ti-line-height-body); margin-bottom: var(--ti-space-4); }
main :deep(.section + .section) { border-top: 1px solid var(--ti-color-border); }
main :deep(.section) {
  padding-block: var(--ti-space-12);
}
main :deep(.section__head) {
  display: grid;
  gap: var(--ti-space-4);
  margin-bottom: var(--ti-space-6);

  h2 { font: 400 var(--ti-font-size-heading) / var(--ti-line-height-heading) var(--ti-font-serif); }

  p {
    max-width: 36em;
    color: var(--ti-color-text-secondary);
    line-height: var(--ti-line-height-body);
    text-wrap: pretty;
  }
}
main :deep(.command) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-3);
  min-width: 0;
  padding: var(--ti-space-2) var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);

  code { font-size: var(--ti-font-size-label); }
}
.task {
  line-height: var(--ti-line-height-body);
  ol, dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
    gap: var(--ti-space-4);
    padding: var(--ti-space-4);
    background: var(--ti-color-surface);
    border-radius: var(--ti-radius-surface);
  }
  li {
    list-style-position: inside;
    border-top: 2px solid var(--ti-color-border);
    padding-top: var(--ti-space-2);
    &:last-child { border-color: var(--ti-color-accent); }
  }
  article { max-width: 40em; margin-block: var(--ti-space-6); }
  h3, dt { font-weight: 600; padding-bottom: var(--ti-space-1); }
  dl > div:last-child { grid-column: 1 / -1; border-top: 1px solid var(--ti-color-border); padding-top: var(--ti-space-4); }
}
.site-footer { border-top: 1px solid var(--ti-color-border); }
.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-4) var(--ti-space-8);
  padding-block: var(--ti-space-6);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ti-space-6);
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: inherit;
    text-decoration: none;
    text-underline-offset: 4px;

    &:hover {
      color: var(--ti-color-text);
      text-decoration: underline;
    }
  }
}
.site-footer__brand {
  --ti-logo-accent: var(--ti-palette-teal);

  display: inline-flex;
  align-items: center;
  gap: var(--ti-space-3);
}
@media (max-width: 1100px) {
  .layout { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .site-header { position: static; }
  .contents { display: none; }
  .chapter-picker {
    display: block;
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--ti-color-canvas);
    border-bottom: 1px solid var(--ti-color-border);
    label {
      display: flex;
      align-items: center;
      gap: var(--ti-space-4);
      color: var(--ti-color-text-secondary);
      font-size: var(--ti-font-size-label);
    }
    select {
      flex: 1;
      min-width: 0;
      min-height: 44px;
      padding: var(--ti-space-2);
      background: var(--ti-color-canvas);
      color: var(--ti-color-text);
      font: 500 var(--ti-font-size-body) / var(--ti-line-height-control) var(--ti-font-sans);
      border: 0;
      cursor: pointer;
      &:focus-visible { outline-offset: -2px; }
    }
  }
}
@media (max-width: 720px) {
  .showcase { --gutter: var(--ti-space-4); }
  .site-header__inner {
    flex-wrap: wrap;
    gap: 0 var(--ti-space-4);
    min-height: 0;
    padding-top: var(--ti-space-3);
  }
  .doc-title { display: none; }
  main :deep(.section) { padding-block: var(--ti-space-8); }
}
@media (max-width: 420px) {
  .brand__name { display: none; }
  .site-tools { flex-wrap: wrap; flex: 0 1 auto; }
}
</style>
