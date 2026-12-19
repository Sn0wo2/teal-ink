<script setup lang="ts">
import { defineTealInkElements } from '@teal-ink/elements'
import { NCode, TiButton, useTiTheme } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCopy } from '../utils/clipboard'

defineTealInkElements()
const archived = ref([false, false])
const { t, locale } = useI18n({ useScope: 'global' })
const copy = useCopy()
const { theme } = useTiTheme()
const routes = computed(() => {
  const [naive, date] = locale.value === 'en' ? ['enUS', 'dateEnUS'] : ['zhCN', 'dateZhCN']
  const archive = t('showcase.start.archive')
  const undo = t('showcase.start.undo')
  const saved = t('showcase.start.archived')
  const active = t('showcase.start.active')
  return [
    {
      title: 'Vue 3',
      text: t('showcase.start.vue'),
      install: 'npm install @teal-ink/vue',
      code: `<script setup lang="ts">
import { ${[date, naive, 'TiButton', 'TiProvider'].sort((a, b) => a.localeCompare(b)).join(', ')} } from '@teal-ink/vue'
import '@teal-ink/vue/style.css'
import { ref } from 'vue'
const archived = ref(false)
\x3c/script>

<template>
  <TiProvider mode="system" :locale="${naive}" :date-locale="${date}">
    <p role="status">{{ archived ? '${saved}' : '${active}' }}</p>
    <TiButton :variant="archived ? 'secondary' : 'primary'" @click="archived = !archived">
      {{ archived ? '${undo}' : '${archive}' }}
    </TiButton>
  </TiProvider>
</template>`,
    },
    {
      title: 'Web Components',
      text: t('showcase.start.elements'),
      install: 'npm install @teal-ink/elements',
      code: `<script type="module">
  import '@teal-ink/elements/register'
  const action = document.querySelector('#action')
  let archived = false
  action.addEventListener('click', () => {
    archived = !archived
    document.querySelector('#note').textContent = archived ? '${saved}' : '${active}'
    action.setAttribute('variant', archived ? 'secondary' : 'primary')
    action.textContent = archived ? '${undo}' : '${archive}'
  })
\x3c/script>

<ti-provider mode="system" locale="${locale.value === 'en' ? 'en-US' : 'zh-CN'}">
  <p role="status" id="note">${active}</p>
  <ti-button id="action" variant="primary">${archive}</ti-button>
</ti-provider>`,
    },
  ]
})
</script>

<template>
  <section id="start" class="section" aria-labelledby="start-title">
    <header class="section__head">
      <h2 id="start-title">{{ t('showcase.nav.start') }}</h2>
      <p>{{ t('showcase.start.lede') }}</p>
    </header>
    <div class="routes">
      <article v-for="(route, index) in routes" :key="route.title" class="route">
        <h3>{{ route.title }}</h3>
        <p>{{ route.text }}</p>
        <div class="pattern">
          <p role="status">{{ t(archived[index] ? 'showcase.start.archived' : 'showcase.start.active') }}</p>
          <TiButton v-if="index === 0" :variant="archived[index] ? 'secondary' : 'primary'" @click="archived[index] = !archived[index]">
            {{ t(archived[index] ? 'showcase.start.undo' : 'showcase.start.archive') }}
          </TiButton>
          <component v-else :is="'ti-provider'" :mode="theme" :locale="locale === 'en' ? 'en-US' : 'zh-CN'">
            <!-- biome-ignore lint/a11y/noStaticElementInteractions: ti-button delegates to a native button in its shadow root -->
            <component :is="'ti-button'" :variant="archived[index] ? 'secondary' : 'primary'" @click="archived[index] = !archived[index]">
              {{ t(archived[index] ? 'showcase.start.undo' : 'showcase.start.archive') }}
            </component>
          </component>
        </div>
        <div class="command">
          <code>{{ route.install }}</code>
          <TiButton
            variant="text"
            size="small"
            :aria-label="t('common.copyValue', { value: route.install })"
            @click="copy(route.install)"
          >
            {{ t('common.copy') }}
          </TiButton>
        </div>
        <details>
          <summary>{{ t('showcase.start.code') }}</summary>
          <NCode :code="route.code" language="html" class="route__code" />
          <TiButton variant="text" @click="copy(route.code, route.title)">{{ t('common.copy') }}</TiButton>
        </details>
      </article>
    </div>
  </section>
</template>

<style scoped lang="scss">
summary { cursor: pointer; padding-block: var(--ti-space-3); }
details { min-width: 0; }
.routes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ti-space-6);
}
.pattern {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-4);
  padding-block: var(--ti-space-4);
  border-block: 1px solid var(--ti-color-border);
}
.route {
  display: grid;
  grid-template-rows: auto auto auto auto 1fr;
  gap: var(--ti-space-4);
  min-width: 0;
  padding: var(--ti-space-6);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);

  h3 { font: 400 1.25rem / 1.3 var(--ti-font-serif); }

  p {
    color: var(--ti-color-text-secondary);
    line-height: var(--ti-line-height-body);
  }
}
.route__code {
  display: block;
  min-width: 0;
  overflow: auto;
  padding: var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
  font-size: var(--ti-font-size-label);
}
@media (max-width: 860px) {
  .routes { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 720px) {
  .route { padding: var(--ti-space-4); }
}
</style>
