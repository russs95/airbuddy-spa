// ── AirBuddy order in progress ────────────────────────────────────────────────
// Shared by /order and /order/payment. Kept in sessionStorage so a reload doesn't
// lose the build. Only component choices are stored, never personal details.
import {
  cleanSelection, defaultSelection, hasAirSensor, orderLines, orderTotal, type OrderSelection,
} from '~/lib/orderCatalog'

const STORAGE_KEY = 'airbuddy-order'

function load(): { selection: OrderSelection, started: boolean } {
  try {
    const saved = import.meta.client ? sessionStorage.getItem(STORAGE_KEY) : null
    if (saved) return { selection: cleanSelection(JSON.parse(saved)), started: true }
  } catch { /* unreadable or blocked storage: start fresh */ }
  return { selection: defaultSelection(), started: false }
}

export function useOrder() {
  const state = useState('order', load)

  const selection = computed(() => state.value.selection)
  const lines = computed(() => orderLines(selection.value))
  const total = computed(() => orderTotal(selection.value))
  const isValid = computed(() => hasAirSensor(selection.value))

  function save() {
    state.value.started = true
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.value.selection))
    } catch { /* storage blocked: the order still works until a reload */ }
  }

  function choose(groupId: string, optionId: string, pick: 'one' | 'many') {
    const current = state.value.selection[groupId] ?? []
    state.value.selection[groupId] = pick === 'one'
      ? [optionId]
      : current.includes(optionId) ? current.filter(id => id !== optionId) : [...current, optionId]
    save()
  }

  /** True once the visitor has made a choice or gone on to payment. */
  const started = computed(() => state.value.started)

  return { selection, lines, total, isValid, started, choose, save }
}
