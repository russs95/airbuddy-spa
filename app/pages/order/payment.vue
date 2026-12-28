<script setup lang="ts">
// DRAFT, unlisted: payment page for /order. No payment provider is connected and
// the delivery details never leave the browser. Card fields must come from the
// provider's hosted form when one is added, not from inputs on this page.
import { formatEuro, SHIPPING_ESTIMATE } from '~/lib/orderCatalog'

definePageMeta({ layout: 'landing' })
useHead({ title: 'Payment', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const { lines, total, isValid, started } = useOrder()
const ready = computed(() => started.value && isValid.value)

const fields = [
  { name: 'name', label: 'Full name', autocomplete: 'name', type: 'text', wide: true },
  { name: 'email', label: 'Email', autocomplete: 'email', type: 'email', wide: true },
  { name: 'address', label: 'Street address', autocomplete: 'street-address', type: 'text', wide: true },
  { name: 'city', label: 'City', autocomplete: 'address-level2', type: 'text' },
  { name: 'postcode', label: 'Postcode', autocomplete: 'postal-code', type: 'text' },
  { name: 'country', label: 'Country', autocomplete: 'country-name', type: 'text', wide: true },
]
const form = reactive<Record<string, string>>(Object.fromEntries(fields.map(f => [f.name, ''])))

const submitted = ref(false)
</script>

<template>
  <div class="lp-landing-page">
    <SiteHeader />

    <main class="lp:mx-auto lp:max-w-6xl lp:px-6 lp:py-12 lp:text-(--ui-text-toned)">
      <h1 class="lp:text-4xl lp:font-bold lp:text-(--ui-text-highlighted)">Payment</h1>

      <div v-if="!ready" class="lp:mt-6">
        <p>You haven't chosen your AirBuddy yet.</p>
        <UButton class="lp:mt-4" to="/order" color="primary" size="lg" label="Choose your parts" />
      </div>

      <template v-else>
        <UAlert
          class="lp:mt-6"
          color="warning"
          variant="soft"
          icon="i-lucide-flask-conical"
          title="Draft page"
          description="Payment isn't connected. You won't be charged, and your details aren't sent or saved."
        />

        <div class="lp:mt-8 lp:grid lp:items-start lp:gap-8 lp:lg:grid-cols-[1fr_22rem]">
          <form class="lp:min-w-0 lp:space-y-8" @submit.prevent="submitted = true">
            <section>
              <h2 class="lp:mb-4 lp:text-xl lp:font-bold lp:text-(--ui-text-highlighted)">Delivery details</h2>
              <div class="lp:grid lp:gap-4 lp:sm:grid-cols-2">
                <UFormField
                  v-for="field in fields"
                  :key="field.name"
                  :label="field.label"
                  :name="field.name"
                  :class="field.wide ? 'lp:sm:col-span-2' : ''"
                >
                  <UInput
                    v-model="form[field.name]"
                    :name="field.name"
                    :type="field.type"
                    :autocomplete="field.autocomplete"
                    required
                    size="lg"
                    class="lp:w-full"
                  />
                </UFormField>
              </div>
            </section>

            <section>
              <h2 class="lp:mb-4 lp:text-xl lp:font-bold lp:text-(--ui-text-highlighted)">Payment method</h2>
              <div class="lp:flex lp:items-center lp:gap-3 lp:rounded-lg lp:border lp:border-dashed lp:border-(--ui-border-accented) lp:p-5 lp:text-(--ui-text-muted)">
                <UIcon name="i-lucide-credit-card" class="lp:size-6 lp:shrink-0" />
                The secure card form will go here.
              </div>
            </section>

            <UAlert
              v-if="submitted"
              color="info"
              variant="soft"
              icon="i-lucide-info"
              title="This is as far as the draft goes"
              description="No order was placed and nothing was charged."
              role="status"
            />

            <div class="lp:flex lp:flex-wrap lp:gap-3">
              <UButton
                type="submit"
                size="lg"
                color="primary"
                icon="i-lucide-lock"
                class="lp:cursor-pointer"
                :label="`Pay ${formatEuro(total + SHIPPING_ESTIMATE)}`"
              />
              <UButton to="/order" size="lg" color="neutral" variant="outline" icon="i-lucide-arrow-left" label="Change my AirBuddy" />
            </div>
          </form>

          <aside class="lp:lg:sticky lp:lg:top-24" aria-label="Order summary">
            <OrderSummary title="Your order" :lines="lines" :total="total" :shipping="SHIPPING_ESTIMATE" />
          </aside>
        </div>
      </template>
    </main>

    <SiteFooter />
  </div>
</template>
