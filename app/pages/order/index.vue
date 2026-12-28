<script setup lang="ts">
// DRAFT, unlisted: commission a ready-made AirBuddy. Nothing links here yet and
// prices are placeholders (see ~/lib/orderCatalog.ts).
import { formatEuro, ORDER_PANELS } from '~/lib/orderCatalog'

definePageMeta({ layout: 'landing' })
useHead({ title: 'Order an AirBuddy', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const { selection, lines, total, isValid, choose, save } = useOrder()

function goToPayment() {
  if (!isValid.value) return
  save()
  navigateTo('/order/payment')
}
</script>

<template>
  <div class="lp-landing-page">
    <SiteHeader />

    <main class="lp:mx-auto lp:max-w-6xl lp:px-6 lp:py-12 lp:text-(--ui-text-toned)">
      <h1 class="lp:text-4xl lp:font-bold lp:text-(--ui-text-highlighted)">Order your AirBuddy</h1>
      <p class="lp:mt-3 lp:max-w-2xl lp:text-lg">
        Choose the parts you want and we'll build it for you. It arrives tested, with airOS installed.
      </p>
      <UAlert
        class="lp:mt-6"
        color="warning"
        variant="soft"
        icon="i-lucide-flask-conical"
        title="Draft page"
        description="Prices are placeholders, and you can't place a real order yet."
      />

      <div class="lp:mt-8 lp:grid lp:items-start lp:gap-8 lp:lg:grid-cols-[1fr_22rem]">
        <div class="lp:min-w-0 lp:space-y-4">
          <details v-for="(panel, index) in ORDER_PANELS" :key="panel.title" class="order-panel" open>
            <summary>
              <span class="order-step">{{ index + 1 }}</span>
              <span class="lp:flex-1">
                <h2 class="lp:text-lg lp:font-bold lp:text-(--ui-text-highlighted)">{{ panel.title }}</h2>
                <span class="lp:text-sm lp:text-(--ui-text-muted)">{{ panel.description }}</span>
              </span>
              <UIcon name="i-lucide-chevron-down" class="order-chevron lp:size-5 lp:shrink-0" />
            </summary>

            <fieldset v-for="group in panel.groups" :key="group.id" class="lp:px-5 lp:pb-5">
              <legend :class="panel.groups.length > 1 ? 'lp:mb-2 lp:font-semibold lp:text-(--ui-text-highlighted)' : 'lp:sr-only'">
                {{ group.label }}
              </legend>
              <div class="lp:grid lp:gap-3 lp:sm:grid-cols-2">
                <label v-for="option in group.options" :key="option.id" class="order-card">
                  <input
                    class="lp:sr-only"
                    :type="group.pick === 'one' ? 'radio' : 'checkbox'"
                    :name="group.id"
                    :value="option.id"
                    :checked="selection[group.id]?.includes(option.id)"
                    @change="choose(group.id, option.id, group.pick)"
                  >
                  <UIcon :name="option.icon" class="lp:mt-0.5 lp:size-5 lp:shrink-0 lp:text-(--ui-primary)" />
                  <span class="lp:flex-1">
                    <span class="lp:block lp:font-semibold lp:text-(--ui-text-highlighted)">{{ option.label }}</span>
                    <span class="lp:text-sm lp:text-(--ui-text-muted)">{{ option.description }}</span>
                  </span>
                  <span class="lp:font-semibold lp:tabular-nums">{{ option.price ? formatEuro(option.price) : 'Free' }}</span>
                </label>
              </div>
            </fieldset>
          </details>
        </div>

        <aside class="lp:lg:sticky lp:lg:top-24" aria-label="Your order">
          <OrderSummary title="Your AirBuddy" :lines="lines" :total="total">
            <UAlert
              v-if="!isValid"
              class="lp:mt-4"
              color="error"
              variant="soft"
              icon="i-lucide-triangle-alert"
              title="Add an air quality sensor"
              description="Choose the ENS160 + AHT21, the SCD41, or both."
            />
            <UButton
              class="lp:mt-4 lp:cursor-pointer"
              block
              size="lg"
              color="primary"
              trailing-icon="i-lucide-arrow-right"
              label="Complete your order"
              :disabled="!isValid"
              @click="goToPayment"
            />
          </OrderSummary>
        </aside>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.order-panel {
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
}
.order-panel summary {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  cursor: pointer;
  list-style: none;
}
.order-panel summary::-webkit-details-marker {
  display: none;
}
.order-step {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--ui-primary);
  color: #111827;
  font-weight: 700;
}
.order-chevron {
  transition: transform 0.15s;
}
.order-panel[open] .order-chevron {
  transform: rotate(180deg);
}
.order-card {
  position: relative;
  display: flex;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid var(--ui-border-accented);
  border-radius: 0.5rem;
  cursor: pointer;
}
.order-card:hover {
  background: var(--ui-bg-elevated);
}
.order-card:has(input:checked) {
  border-color: var(--ui-primary);
  box-shadow: inset 0 0 0 1px var(--ui-primary);
}
.order-card:has(input:focus-visible) {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}
</style>
