<script setup lang="ts">
// Itemised order with total. Used beside the builder and on the payment page.
import { formatEuro, type OrderLine } from '~/lib/orderCatalog'

const props = defineProps<{ title: string, lines: OrderLine[], total: number, shipping?: number }>()
const grandTotal = computed(() => props.total + (props.shipping ?? 0))
</script>

<template>
  <UCard>
    <h2 class="lp:mb-4 lp:text-xl lp:font-bold lp:text-(--ui-text-highlighted)">{{ title }}</h2>
    <ul class="lp:space-y-3 lp:text-sm">
      <li v-for="line in lines" :key="line.key" class="lp:flex lp:justify-between lp:gap-4">
        <span>
          <span class="lp:block lp:text-(--ui-text-highlighted)">{{ line.label }}</span>
          <span class="lp:text-(--ui-text-muted)">{{ line.detail }}</span>
        </span>
        <span class="lp:tabular-nums">{{ line.price ? formatEuro(line.price) : 'Included' }}</span>
      </li>
      <li v-if="shipping !== undefined" class="lp:flex lp:justify-between lp:gap-4">
        <span class="lp:text-(--ui-text-highlighted)">Shipping (estimate)</span>
        <span class="lp:tabular-nums">{{ formatEuro(shipping) }}</span>
      </li>
    </ul>
    <div class="lp:mt-4 lp:flex lp:items-baseline lp:justify-between lp:border-t lp:border-(--ui-border) lp:pt-4 lp:text-(--ui-text-highlighted)">
      <span class="lp:font-semibold">Total</span>
      <strong class="lp:text-2xl lp:tabular-nums" data-order-total aria-live="polite">{{ formatEuro(grandTotal) }}</strong>
    </div>
    <p v-if="shipping === undefined" class="lp:mt-1 lp:text-xs lp:text-(--ui-text-muted)">Shipping is added on the next page.</p>
    <slot />
  </UCard>
</template>
