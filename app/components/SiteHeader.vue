<script setup lang="ts">
// Header + hamburger menu shared by the public pages (landing, build guide).
// Bind v-model:lang to show the EN/ID switcher.
import { API_REPO_URL, HARDWARE_DOC_URL, REPO_URL, SIGNUP_URL, WIRING_DOC_URL } from '~/lib/projectLinks'

const lang = defineModel<'en' | 'id'>('lang')

const { isAuthed, login } = useSession()

// Logged in → go to the dashboard; otherwise run the Buwana login flow and
// land on the dashboard afterwards.
function onLoginClick() {
  if (isAuthed.value) return navigateTo('/dashboard')
  login(undefined, '/dashboard')
}

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
function toggleDark() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

const menu = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', to: '/', icon: 'i-lucide-home', color: 'lp:text-orange-400' },
      { label: 'Dashboard', to: '/dashboard', icon: 'i-lucide-layout-dashboard', color: 'lp:text-orange-400' },
      { label: 'Build Your Own', to: '/build', icon: 'i-lucide-hammer', color: 'lp:text-orange-400' },
    ],
  },
  {
    title: 'Project Docs',
    links: [
      { label: 'About the Project', to: REPO_URL, icon: 'i-lucide-info', color: 'lp:text-cyan-400' },
      { label: 'Hardware Stack', to: HARDWARE_DOC_URL, icon: 'i-lucide-package', color: 'lp:text-cyan-400' },
      { label: 'Wiring Guide', to: WIRING_DOC_URL, icon: 'i-lucide-cable', color: 'lp:text-orange-400' },
      { label: 'AirBuddy Live Example', to: 'https://air2.earthen.io/example', icon: 'i-lucide-activity', color: 'lp:text-cyan-400' },
      { label: 'API GitHub Repo', to: API_REPO_URL, icon: 'i-lucide-server', color: 'lp:text-cyan-400' },
    ],
  },
]
</script>

<template>
  <UHeader to="/" title="AirBuddy" toggle-side="left" :ui="{ content: 'ab-header-panel lp:lg:flex', overlay: 'lp:lg:block' }">
    <template #title>
      <img v-if="isDark" src="/svgs/airbuddy-logo-dark.svg" alt="AirBuddy" class="lp:hidden lp:sm:block lp:h-8 lp:w-auto" />
      <img v-else src="/svgs/airbuddy-logo-light.svg" alt="AirBuddy" class="lp:hidden lp:sm:block lp:h-8 lp:w-auto" />
      <img src="/svgs/ab-icon.svg" alt="AirBuddy" class="lp:block lp:sm:hidden lp:h-8 lp:w-8" />
    </template>

    <!-- Right slot -->
    <template #right>
      <div class="lp:flex lp:items-center lp:gap-2">
        <!-- Language toggle -->
        <div v-if="lang" class="lp:flex lp:rounded-lg lp:border lp:border-gray-200 lp:dark:border-gray-700 lp:overflow-hidden">
          <UButton
            :variant="lang === 'en' ? 'solid' : 'ghost'"
            color="primary"
            size="xs"
            class="lp:cursor-pointer"
            @click="lang = 'en'"
          >EN</UButton>
          <UButton
            :variant="lang === 'id' ? 'solid' : 'ghost'"
            color="primary"
            size="xs"
            class="lp:cursor-pointer"
            @click="lang = 'id'"
          >ID</UButton>
        </div>

        <!-- Dark mode toggle -->
        <UButton
          :icon="isDark ? 'i-lucide-moon' : 'i-lucide-sun'"
          color="neutral"
          variant="ghost"
          size="sm"
          class="lp:cursor-pointer"
          aria-label="Toggle dark mode"
          @click="toggleDark"
        />

        <!-- Login button -->
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-log-in"
          class="lp:cursor-pointer"
          @click="onLoginClick"
        >
          {{ isAuthed ? 'Dashboard' : 'Login' }}
        </UButton>

        <!-- Sign Up CTA -->
        <UButton
          :to="SIGNUP_URL"
          target="_blank"
          color="primary"
          variant="solid"
          size="sm"
          icon="i-lucide-user-plus"
          class="lp:hidden lp:sm:flex"
        >
          {{ lang === 'id' ? 'Daftar' : 'Sign Up' }}
        </UButton>
      </div>
    </template>

    <!-- Explicit hamburger toggle (all screen sizes) -->
    <template #toggle="{ open, toggle: toggleMenu }">
      <UButton
        :icon="open ? 'i-lucide-x' : 'i-lucide-menu'"
        color="neutral"
        variant="ghost"
        size="sm"
        class="lp:flex lp:cursor-pointer"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="toggleMenu"
      />
    </template>

    <!-- Hamburger panel — UHeader hides it at lg+ by default; re-enabled via :ui above -->
    <template #body>
      <nav class="lp:flex lp:flex-col lp:gap-1 lp:p-4">
        <template v-for="group in menu" :key="group.title">
          <p class="lp:text-xs lp:font-semibold lp:uppercase lp:tracking-widest lp:text-gray-400 lp:dark:text-gray-500 lp:px-3 lp:pb-2 lp:pt-3">
            {{ group.title }}
          </p>
          <NuxtLink
            v-for="link in group.links"
            :key="link.label"
            :to="link.to"
            :target="link.to.startsWith('http') ? '_blank' : undefined"
            class="lp:flex lp:items-center lp:gap-3 lp:px-3 lp:py-2.5 lp:rounded-lg lp:text-sm lp:text-gray-700 lp:dark:text-gray-200 lp:hover:bg-gray-100 lp:dark:hover:bg-gray-800 lp:transition-colors"
          >
            <UIcon :name="link.icon" class="lp:w-4 lp:h-4 lp:flex-shrink-0" :class="link.color" />
            {{ link.label }}
          </NuxtLink>
        </template>
      </nav>
    </template>
  </UHeader>
</template>

<style>
/* ─── Header menu panel width ───────────────────────────────────────────── */
/* Full-width on mobile, sidebar-style on tablet/desktop */
.ab-header-panel {
  width: 100% !important;
  max-width: 100% !important;
}
@media (min-width: 769px) {
  .ab-header-panel {
    width: 25vw !important;
    min-width: 260px !important;
    max-width: 480px !important;
  }
  /* The page header stays visible beside the sidebar, so don't repeat its
     buttons here — they overlap the logo at this width */
  .ab-header-panel [data-slot="right"] {
    display: none !important;
  }
}
</style>
