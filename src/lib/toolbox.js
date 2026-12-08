export const HISTORY_LIMIT = 200

export function createId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

export function formatToolCode(sequence) {
  return `TOOL-${String(sequence).padStart(4, '0')}`
}

const clean = (value) => (typeof value === 'string' ? value.trim() : '')

export function toToolInput(values) {
  return {
    name: clean(values.name),
    brand: clean(values.brand),
    model: clean(values.model),
    serialNumber: clean(values.serialNumber),
    categoryId: values.categoryId ?? '',
    description: clean(values.description),
    photo: values.photo || null,
    exists: values.exists !== false,
  }
}

export function validateToolInput(input, { requireProof = false } = {}) {
  const errors = {}
  if (!requireProof && !input.name) errors.name = 'validation.nameRequired'
  if (!requireProof && !input.categoryId) errors.categoryId = 'validation.categoryRequired'
  if (requireProof && !input.exists) errors.exists = 'validation.existsRequired'
  if (requireProof && !input.photo) errors.photo = 'validation.photoRequired'
  return errors
}

function withHistoryEntry(store, entry) {
  const item = {
    id: createId(),
    at: new Date().toISOString(),
    actorId: store.currentUserId,
    ...entry,
  }
  return [item, ...store.history].slice(0, HISTORY_LIMIT)
}

export function registerTool(store, input) {
  const sequence = store.sequence + 1
  const now = new Date().toISOString()
  const tool = {
    ...input,
    id: createId(),
    code: formatToolCode(sequence),
    registeredById: store.currentUserId,
    createdAt: now,
    updatedAt: now,
  }
  return {
    ...store,
    sequence,
    tools: [tool, ...store.tools],
    history: withHistoryEntry(store, {
      action: 'created',
      toolId: tool.id,
      toolCode: tool.code,
      toolName: tool.name,
    }),
  }
}

export function updateTool(store, toolId, input) {
  const existing = store.tools.find((tool) => tool.id === toolId)
  if (!existing) return store
  const updated = { ...existing, ...input, updatedAt: new Date().toISOString() }
  return {
    ...store,
    tools: store.tools.map((tool) => (tool.id === toolId ? updated : tool)),
    history: withHistoryEntry(store, {
      action: 'updated',
      toolId,
      toolCode: existing.code,
      toolName: updated.name,
    }),
  }
}

export function deleteTool(store, toolId) {
  const existing = store.tools.find((tool) => tool.id === toolId)
  if (!existing) return store
  return {
    ...store,
    tools: store.tools.filter((tool) => tool.id !== toolId),
  }
}

export function addCategory(store, name) {
  const trimmed = name.trim()
  if (!trimmed) return store
  return {
    ...store,
    categories: [...store.categories, { id: createId(), name: trimmed }],
  }
}

export function renameCategory(store, categoryId, name) {
  const trimmed = name.trim()
  if (!trimmed) return store
  return {
    ...store,
    categories: store.categories.map((category) =>
      category.id === categoryId ? { id: category.id, name: trimmed } : category,
    ),
  }
}

export function deleteCategory(store, categoryId) {
  const inUse = store.tools.some((tool) => tool.categoryId === categoryId)
  if (inUse) return store
  return {
    ...store,
    categories: store.categories.filter((category) => category.id !== categoryId),
  }
}

export function updateCurrentUser(store, patch) {
  return {
    ...store,
    users: store.users.map((user) =>
      user.id === store.currentUserId ? { ...user, ...patch } : user,
    ),
  }
}

export function addUser(store, values) {
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  if (currentUser?.role !== 'admin') return store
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
      role: 'member',
    }],
  }
}

export function deleteUser(store, userId) {
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  if (currentUser?.role !== 'admin' || userId === store.currentUserId || !store.users.some((user) => user.id === userId)) return store
  return {
    ...store,
    users: store.users.filter((user) => user.id !== userId),
  }
}

export function updateSettings(store, patch) {
  return { ...store, settings: { ...store.settings, ...patch } }
}

export function clearHistory(store) {
  return { ...store, history: [] }
}
