import { createSeedStore, DEFAULT_SETTINGS } from './sample-data.js'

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
    const hasInvalidCurrentUser = !normalized.users.some((user) => user.id === parsed.currentUserId)
    const needsThemeDefaultMigration = parsed.settings?.themeDefaultMigrated !== true
    if (hasLegacyOwners || hasDeletedHistory || hasInvalidCurrentUser || needsThemeDefaultMigration) {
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
  const users = Array.isArray(raw.users) && raw.users.length > 0 ? raw.users : seed.users
  const currentUserId = users.some((user) => user.id === raw.currentUserId)
    ? raw.currentUserId
    : users.find((user) => user.id === seed.currentUserId)?.id ?? users.find((user) => user.role === 'admin')?.id ?? users[0].id
  return {
    ...seed,
    ...raw,
    sequence: Number.isInteger(raw.sequence) ? raw.sequence : seed.sequence,
    tools: Array.isArray(raw.tools) ? raw.tools.map(({ ownerId, ...tool }) => ({ ...tool, exists: tool.exists ?? true })) : [],
    history: Array.isArray(raw.history) ? raw.history.filter((entry) => entry.action !== 'deleted') : [],
    categories: Array.isArray(raw.categories) && raw.categories.length > 0 ? raw.categories : seed.categories,
    users,
    currentUserId,
    settings: normalizeSettings(raw.settings),
  }
}

function normalizeSettings(rawSettings = {}) {
  const settings = { ...DEFAULT_SETTINGS, ...rawSettings }
  if (rawSettings.themeDefaultMigrated !== true && (!rawSettings.theme || rawSettings.theme === 'system')) {
    settings.theme = 'dark'
  }
  settings.themeDefaultMigrated = true
  return settings
}
