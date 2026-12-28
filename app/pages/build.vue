<script setup lang="ts">
// Step-by-step AirBuddy build guide. The text lives in ~/lib/buildGuide.ts.
import { buildGuide } from '~/lib/buildGuide'
import { INSTALL_COMMAND, REPO_URL } from '~/lib/projectLinks'

definePageMeta({ layout: 'landing' })

const lang = useSiteLang()
const t = computed(() => buildGuide[lang.value])
useHead({ title: () => t.value.title, htmlAttrs: { lang } })

const steps = computed(() => [
  { id: 'parts', title: t.value.parts.title },
  { id: 'register', title: t.value.register.title },
  { id: 'wire', title: t.value.wire.title },
  { id: 'install', title: t.value.install.title },
  { id: 'first-boot', title: t.value.firstBoot.title },
  { id: 'dashboard', title: t.value.dashboard.title },
])

const SCAN_COMMAND = '~/Documents/AirBuddy/.tools-venv/bin/mpremote connect auto run ~/Documents/AirBuddy/turtleOS/tests/i2c_scan.py'

const copied = ref('')
async function copyCommand(command: string) {
  await navigator.clipboard.writeText(command)
  copied.value = command
  setTimeout(() => { copied.value = '' }, 2000)
}
</script>

<!-- eslint-disable vue/no-v-html -- static content from ~/lib/buildGuide.ts -->
<template>
  <div class="lp-landing-page">
    <SiteHeader v-model:lang="lang" />

    <main class="bg-guide lp:mx-auto lp:max-w-3xl lp:px-6 lp:py-12">
      <h1>{{ t.title }}</h1>
      <p class="bg-lead">{{ t.lead }}</p>

      <ol class="bg-toc">
        <li v-for="step in steps" :key="step.id">
          <a :href="`#${step.id}`">{{ step.title }}</a>
        </li>
      </ol>

      <UAlert color="info" variant="soft" icon="i-lucide-info" :title="t.turtle.title" :description="t.turtle.text" />

      <section id="parts">
        <h2><span>1</span> {{ t.parts.title }}</h2>
        <h3>{{ t.parts.coreTitle }}</h3>
        <dl>
          <div v-for="[name, text] in t.parts.core" :key="name">
            <dt>{{ name }}</dt>
            <dd>{{ text }}</dd>
          </div>
        </dl>
        <h3>{{ t.parts.extraTitle }}</h3>
        <dl>
          <div v-for="[name, text] in t.parts.extra" :key="name">
            <dt>{{ name }}</dt>
            <dd>{{ text }}</dd>
          </div>
        </dl>
        <p v-html="t.parts.note" />
      </section>

      <section id="register">
        <h2><span>2</span> {{ t.register.title }}</h2>
        <p v-html="t.register.intro" />
        <ol>
          <li v-for="item in t.register.steps" :key="item" v-html="item" />
        </ol>
        <UAlert color="warning" variant="soft" icon="i-lucide-key-round" :title="t.register.warnTitle" :description="t.register.warn" />
      </section>

      <section id="wire">
        <h2><span>3</span> {{ t.wire.title }}</h2>
        <p v-html="t.wire.intro" />
        <h3>{{ t.wire.i2cTitle }}</h3>
        <p v-html="t.wire.i2cIntro" />
        <div class="bg-table">
          <table>
            <thead><tr><th v-for="head in t.wire.i2cHead" :key="head">{{ head }}</th></tr></thead>
            <tbody>
              <tr v-for="[pin, xiao, colour, swatch] in t.wire.i2c" :key="pin">
                <td>{{ pin }}</td>
                <td>{{ xiao }}</td>
                <td><i :style="{ background: swatch }" />{{ colour }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>{{ t.wire.buttonTitle }}</h3>
        <div class="bg-table">
          <table>
            <thead><tr><th v-for="head in t.wire.buttonHead" :key="head">{{ head }}</th></tr></thead>
            <tbody>
              <tr v-for="[pin, xiao, colour, swatch] in t.wire.button" :key="pin">
                <td>{{ pin }}</td>
                <td>{{ xiao }}</td>
                <td><i :style="{ background: swatch }" />{{ colour }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>{{ t.wire.powerTitle }}</h3>
        <p v-html="t.wire.powerUsb" />
        <p v-html="t.wire.powerBattery" />
        <ul>
          <li v-for="item in t.wire.battery" :key="item" v-html="item" />
        </ul>
        <p v-html="t.wire.powerNote" />
        <UAlert color="error" variant="soft" icon="i-lucide-triangle-alert" :title="t.wire.warnTitle" :description="t.wire.warn" />
        <h3>{{ t.wire.gpsTitle }}</h3>
        <p v-html="t.wire.gps" />
      </section>

      <section id="install">
        <h2><span>4</span> {{ t.install.title }}</h2>
        <p v-html="t.install.intro" />
        <div class="bg-command">
          <code>{{ INSTALL_COMMAND }}</code>
          <UButton
            size="xs"
            color="neutral"
            variant="soft"
            class="lp:cursor-pointer"
            :icon="copied === INSTALL_COMMAND ? 'i-lucide-check' : 'i-lucide-copy'"
            :label="copied === INSTALL_COMMAND ? t.copied : t.copy"
            @click="copyCommand(INSTALL_COMMAND)"
          />
        </div>
        <h3>{{ t.install.bootTitle }}</h3>
        <p v-html="t.install.bootIntro" />
        <ol>
          <li v-for="item in t.install.boot" :key="item" v-html="item" />
        </ol>
        <p v-html="t.install.bootNote" />
        <h3>{{ t.install.askTitle }}</h3>
        <dl>
          <div v-for="[name, text] in t.install.ask" :key="name">
            <dt>{{ name }}</dt>
            <dd>{{ text }}</dd>
          </div>
        </dl>
        <p v-html="t.install.askNote" />
      </section>

      <section id="first-boot">
        <h2><span>5</span> {{ t.firstBoot.title }}</h2>
        <p v-html="t.firstBoot.intro" />
        <div class="bg-table">
          <table>
            <thead><tr><th v-for="head in t.firstBoot.gestureHead" :key="head">{{ head }}</th></tr></thead>
            <tbody>
              <tr v-for="[press, does] in t.firstBoot.gestures" :key="press">
                <td>{{ press }}</td>
                <td>{{ does }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>{{ t.firstBoot.helpTitle }}</h3>
        <dl>
          <div>
            <dt>{{ t.firstBoot.noBoard[0] }}</dt>
            <dd v-html="t.firstBoot.noBoard[1]" />
          </div>
          <div>
            <dt>{{ t.firstBoot.blank[0] }}</dt>
            <dd>
              {{ t.firstBoot.blank[1] }}
              <div class="bg-command">
                <code>{{ SCAN_COMMAND }}</code>
                <UButton
                  size="xs"
                  color="neutral"
                  variant="soft"
                  class="lp:cursor-pointer"
                  :icon="copied === SCAN_COMMAND ? 'i-lucide-check' : 'i-lucide-copy'"
                  :label="copied === SCAN_COMMAND ? t.copied : t.copy"
                  @click="copyCommand(SCAN_COMMAND)"
                />
              </div>
              <span v-html="t.firstBoot.blankNote" />
            </dd>
          </div>
          <div>
            <dt>{{ t.firstBoot.mistyped[0] }}</dt>
            <dd v-html="t.firstBoot.mistyped[1]" />
          </div>
          <div>
            <dt>{{ t.firstBoot.stuck[0] }}</dt>
            <dd v-html="t.firstBoot.stuck[1]" />
          </div>
        </dl>
      </section>

      <section id="dashboard">
        <h2><span>6</span> {{ t.dashboard.title }}</h2>
        <p v-html="t.dashboard.text" />
        <div class="lp:mt-6 lp:flex lp:flex-wrap lp:gap-3">
          <UButton to="/dashboard" color="primary" size="lg" icon="i-lucide-layout-dashboard" :label="t.dashboard.open" />
          <UButton :to="REPO_URL" target="_blank" color="neutral" variant="outline" size="lg" icon="i-lucide-github" :label="t.dashboard.code" />
        </div>
      </section>
    </main>

    <SiteFooter :lang="lang" />
  </div>
</template>

<style>
/* Not scoped: the guide text is rendered with v-html. All rules sit under bg-* */
.bg-guide {
  color: var(--ui-text-toned);
  line-height: 1.7;
}
.bg-guide h1,
.bg-guide h2,
.bg-guide h3,
.bg-guide strong,
.bg-guide dt {
  color: var(--ui-text-highlighted);
}
.bg-guide h1 {
  font-size: clamp(2rem, 6vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
}
.bg-lead {
  margin: 1rem 0 2rem;
  font-size: 1.125rem;
}
.bg-guide section {
  margin-top: 3.5rem;
  scroll-margin-top: calc(var(--ui-header-height) + 1.5rem);
}
.bg-guide h2 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.25;
}
.bg-guide h2 span {
  color: var(--ui-primary);
}
.bg-guide h3 {
  margin: 2rem 0 0.5rem;
  font-size: 1.1rem;
  font-weight: 700;
}
.bg-guide section > p,
.bg-guide section > ol,
.bg-guide section > ul {
  margin: 0.75rem 0;
}
.bg-guide section > ol,
.bg-toc {
  list-style: decimal;
  padding-left: 1.5rem;
}
.bg-guide section > ul {
  list-style: disc;
  padding-left: 1.5rem;
}
.bg-guide li {
  margin: 0.35rem 0;
}
.bg-toc {
  margin-bottom: 2rem;
}
.bg-guide :is(p, li, dd) a {
  color: var(--ui-text-highlighted);
  text-decoration: underline;
  text-decoration-color: var(--ui-primary);
  text-underline-offset: 3px;
}
.bg-guide a:hover {
  text-decoration-thickness: 2px;
}
.bg-guide dl > div {
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--ui-border);
}
.bg-guide dt {
  font-weight: 600;
}
.bg-table {
  margin: 1rem 0;
  overflow-x: auto;
}
.bg-table table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
.bg-table th,
.bg-table td {
  padding: 0.6rem 0.75rem 0.6rem 0;
  border-bottom: 1px solid var(--ui-border);
  vertical-align: top;
}
.bg-table th {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}
.bg-table i {
  display: inline-block;
  width: 0.75rem;
  height: 0.75rem;
  margin-right: 0.5rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 50%;
}
.bg-command {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin: 1rem 0;
  padding: 0.9rem;
  border-radius: 0.5rem;
  background: var(--ui-bg-elevated);
}
.bg-command code {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 0.85rem;
}
.bg-guide kbd {
  padding: 0.05rem 0.4rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 0.25rem;
  font-size: 0.85em;
}
</style>
