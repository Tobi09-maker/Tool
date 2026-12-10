import { createId } from '@/helpers/tool-actions.js'

const clean = (value) => (typeof value === 'string' ? value.trim() : '')

function getAdmin(store) {
  return store.users.find((user) => user.id === store.currentUserId)?.role === 'admin'
}

export function addCategory(store, name) {
  if (!getAdmin(store)) return store
  const trimmed = name.trim()
  if (!trimmed || store.categories.some((category) => category.name?.trim().toLowerCase() === trimmed.toLowerCase())) return store
  return { ...store, categories: [...store.categories, { id: createId(), name: trimmed }] }
}

export function renameCategory(store, categoryId, name) {
  if (!getAdmin(store)) return store
  const trimmed = name.trim()
  if (!trimmed || store.categories.some((category) => category.id !== categoryId && category.name?.trim().toLowerCase() === trimmed.toLowerCase())) return store
  return {
    ...store,
    categories: store.categories.map((category) => category.id === categoryId ? { id: category.id, name: trimmed } : category),
  }
}

export function deleteCategory(store, categoryId) {
  if (!getAdmin(store) || store.tools.some((tool) => tool.categoryId === categoryId)) return store
  return { ...store, categories: store.categories.filter((category) => category.id !== categoryId) }
}

export function updateCurrentUser(store, patch) {
  return { ...store, users: store.users.map((user) => user.id === store.currentUserId ? { ...user, ...patch } : user) }
}

export function addUser(store, values) {
  if (!getAdmin(store)) return store
  const name = clean(values.name)
  const email = clean(values.email)
  if (!name || !email) return store
  return {
    ...store,
    users: [...store.users, {
      id: createId(),
      name,
      email,
      phone: '',
      department: clean(values.department),
      role: values.role === 'admin' ? 'admin' : 'member',
      passwordSalt: values.passwordSalt,
      passwordHash: values.passwordHash,
    }],
  }
}

export function updateUserPassword(store, userId, passwordData) {
  if (!getAdmin(store) || !store.users.some((user) => user.id === userId)) return store
  return { ...store, users: store.users.map((user) => user.id === userId ? { ...user, ...passwordData } : user) }
}

export function updateSettings(store, patch) {
  return { ...store, settings: { ...store.settings, ...patch } }
}
