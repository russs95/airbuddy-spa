// ── AirBuddy order catalogue ──────────────────────────────────────────────────
// PLACEHOLDER PRICES, in euros: ballpark figures for the draft order page.
// Edit prices and options here; the order and payment pages follow.
//
// When real payments are added, the backend must work out the total from its own
// price list. Never charge an amount sent by the browser.

export interface OrderOption {
  id: string
  label: string
  description: string
  price: number
  icon: string
  /** Counts as an air quality sensor. Every order needs at least one. */
  air?: boolean
}

export interface OrderGroup {
  id: string
  label: string
  /** 'many' = pick any number, 'one' = pick exactly one */
  pick: 'one' | 'many'
  options: OrderOption[]
}

export interface OrderPanel {
  title: string
  description: string
  groups: OrderGroup[]
}

// Always included: the parts every AirBuddy needs, plus building it.
export const CORE = {
  label: 'Core kit and assembly',
  description: 'XIAO ESP32-S3, clock, wiring, airOS installed, built and tested',
  price: 45,
}

export const SHIPPING_ESTIMATE = 15

export const ORDER_PANELS: OrderPanel[] = [
  {
    title: 'Choose your sensors',
    description: 'Pick as many as you like. You need at least one air quality sensor.',
    groups: [{
      id: 'sensors',
      label: 'Sensors',
      pick: 'many',
      options: [
        { id: 'ens160', label: 'Air quality (ENS160 + AHT21)', description: 'TVOCs, estimated CO₂, temperature and humidity.', price: 12, icon: 'i-lucide-wind', air: true },
        { id: 'scd41', label: 'True CO₂ (SCD41)', description: 'Measures CO₂ directly instead of estimating it.', price: 28, icon: 'i-lucide-gauge', air: true },
        { id: 'bme280', label: 'Air pressure (BME280)', description: 'Barometric pressure, plus temperature and humidity.', price: 6, icon: 'i-lucide-cloud-sun' },
        { id: 'gps', label: 'GPS (L76K)', description: 'Records where each reading was taken.', price: 16, icon: 'i-lucide-map-pin' },
      ],
    }],
  },
  {
    title: 'Choose your display',
    description: 'Both OLED screens show the same 128×64 picture. The larger one is easier to read.',
    groups: [{
      id: 'oled',
      label: 'OLED size',
      pick: 'one',
      options: [
        { id: 'small', label: 'Small, 0.96 inch', description: 'Compact and discreet.', price: 5, icon: 'i-lucide-smartphone' },
        { id: 'large', label: 'Large, 1.3 inch', description: 'Easier to read across a room.', price: 9, icon: 'i-lucide-monitor' },
      ],
    }],
  },
  {
    title: 'Choose your button',
    description: 'One button moves you through every screen.',
    groups: [
      {
        id: 'buttonMaterial',
        label: 'Button material',
        pick: 'one',
        options: [
          { id: 'plastic', label: 'Plastic', description: 'Light and simple.', price: 2, icon: 'i-lucide-circle' },
          { id: 'metal', label: 'Metal', description: 'Solid feel, made to last.', price: 6, icon: 'i-lucide-circle-dot' },
        ],
      },
      {
        id: 'buttonLight',
        label: 'Button light',
        pick: 'one',
        options: [
          { id: 'plain', label: 'Plain', description: 'No light.', price: 0, icon: 'i-lucide-lightbulb-off' },
          { id: 'led', label: 'LED', description: 'Lights up when you press it.', price: 3, icon: 'i-lucide-lightbulb' },
        ],
      },
    ],
  },
  {
    title: 'Choose your circuit board',
    description: 'Your AirBuddy is mounted on a real wood board.',
    groups: [{
      id: 'board',
      label: 'Circuit board',
      pick: 'one',
      options: [
        { id: 'pine', label: 'Pine', description: 'Pale and light, with a soft grain.', price: 8, icon: 'i-lucide-tree-pine' },
        { id: 'teak', label: 'Teak', description: 'Dark, dense and naturally durable.', price: 15, icon: 'i-lucide-trees' },
      ],
    }],
  },
]

export const ORDER_GROUPS = ORDER_PANELS.flatMap(p => p.groups)

/** Group id → chosen option ids (one entry for 'one' groups). */
export type OrderSelection = Record<string, string[]>

export function defaultSelection(): OrderSelection {
  return {
    sensors: ['ens160'], oled: ['small'], buttonMaterial: ['plastic'], buttonLight: ['plain'], board: ['pine'],
  }
}

// Drops options that no longer exist and fills gaps, so a selection saved before
// a catalogue change can't break the page.
export function cleanSelection(raw: unknown): OrderSelection {
  const saved = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const out = defaultSelection()
  for (const group of ORDER_GROUPS) {
    const value = saved[group.id]
    if (!Array.isArray(value)) continue
    const ids = group.options.map(o => o.id).filter(id => value.includes(id))
    if (group.pick === 'many') out[group.id] = ids
    else if (ids.length) out[group.id] = ids.slice(0, 1)
  }
  return out
}

export interface OrderLine { key: string, label: string, detail: string, price: number }

export function orderLines(selection: OrderSelection): OrderLine[] {
  return [
    { key: 'core', label: CORE.label, detail: CORE.description, price: CORE.price },
    ...ORDER_GROUPS.flatMap(group => group.options
      .filter(o => selection[group.id]?.includes(o.id))
      .map(o => ({ key: `${group.id}:${o.id}`, label: group.label, detail: o.label, price: o.price }))),
  ]
}

export const orderTotal = (selection: OrderSelection) =>
  orderLines(selection).reduce((sum, line) => sum + line.price, 0)

export const hasAirSensor = (selection: OrderSelection) =>
  ORDER_GROUPS.some(g => g.options.some(o => o.air && selection[g.id]?.includes(o.id)))

export const formatEuro = (value: number) => `€${value.toLocaleString('en-GB')}`
