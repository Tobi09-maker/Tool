import { createSeedStore, DEFAULT_SETTINGS } from './seed.js'

export const STORE_KEY = 'toolbox.store.v1'

export function loadStore() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY)
    if (raw === null) {
      const seed = createSeedStore()
      saveStore(seed)
      return seed
    }
    const parsed = JSON.parse(raw)
    const normalized = normalizeStore(parsed)
    const hasLegacyOwners = Array.isArray(parsed.tools) && parsed.tools.some((tool) => Object.hasOwn(tool, 'ownerId'))
    const hasDeletedHistory = Array.isArray(parsed.history) && parsed.history.some((entry) => entry.action === 'deleted')
    if (hasLegacyOwners || hasDeletedHistory) {
      saveStore(normalized)
    }
    return normalized
  } catch {
    return createSeedStore()
  }
}

export function saveStore(store) {
  window.localStorage.setItem(STORE_KEY, JSON.stringify(store))
}

function normalizeStore(raw) {
  const seed = createSeedStore()
  return {
    ...seed,
    ...raw,
    sequence: Number.isInteger(raw.sequence) ? raw.sequence : seed.sequence,
    tools: Array.isArray(raw.tools) ? raw.tools.map(({ ownerId, ...tool }) => ({ ...tool, exists: tool.exists ?? true })) : [],
    history: Array.isArray(raw.history) ? raw.history.filter((entry) => entry.action !== 'deleted') : [],
    categories: Array.isArray(raw.categories) && raw.categories.length > 0 ? raw.categories : seed.categories,
    users: Array.isArray(raw.users) && raw.users.length > 0 ? raw.users : seed.users,
    settings: { ...DEFAULT_SETTINGS, ...raw.settings },
  }
}
