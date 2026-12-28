<script setup lang="ts">
// Footer shared by the public pages (landing, build guide).
import { REPO_URL } from '~/lib/projectLinks'

const props = withDefaults(defineProps<{ lang?: 'en' | 'id' }>(), { lang: 'en' })

const copy = computed(() => props.lang === 'id'
  ? {
      dashboard: 'Dasbor',
      legal: 'Open source. Dibangun dengan ❤️ untuk udara bersih.',
      hosting: { before: 'Hosting disediakan oleh server ', after: ' di Indonesia' },
    }
  : {
      dashboard: 'Dashboard',
      legal: 'Open source. Built with ❤️ for clean air.',
      hosting: { before: 'Hosting provided by ', after: '\'s servers in Indonesia' },
    })

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
const linkClass = 'lp:text-sm lp:text-gray-500 lp:dark:text-gray-400 lp:hover:text-cyan-400 lp:transition-colors'
</script>

<template>
  <UFooter>
    <template #left>
      <div class="lp:flex lp:items-center lp:gap-3">
        <img v-if="isDark" src="/svgs/airbuddy-logo-dark.svg" alt="AirBuddy" class="lp:h-6 lp:w-auto" />
        <img v-else src="/svgs/airbuddy-logo-light.svg" alt="AirBuddy" class="lp:h-6 lp:w-auto" />
        <span class="lp:text-sm lp:text-gray-500 lp:dark:text-gray-400">Know Thy Air</span>
      </div>
    </template>

    <template #default>
      <nav class="lp:flex lp:items-center lp:gap-4">
        <NuxtLink to="/dashboard" :class="linkClass">{{ copy.dashboard }}</NuxtLink>
        <NuxtLink :to="REPO_URL" target="_blank" :class="linkClass">GitHub</NuxtLink>
      </nav>
    </template>

    <template #right>
      <div class="lp:text-xs lp:text-gray-400 lp:dark:text-gray-500 lp:text-center lp:lg:text-right">
        <p>{{ copy.legal }}</p>
        <p>
          {{ copy.hosting.before }}<a
            href="https://www.dewaweb.com"
            target="_blank"
            rel="noopener"
            class="lp:underline lp:hover:text-cyan-400 lp:transition-colors"
          >DewaWeb</a>{{ copy.hosting.after }}
        </p>
      </div>
    </template>
  </UFooter>
</template>
