export const HISTORY_LIMIT = 200

export function createId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

export function formatToolCode(sequence) {
  return `TOOL-${String(sequence).padStart(4, '0')}`
}

const clean = (value) => (typeof value === 'string' ? value.trim() : '')

export function toToolInput(values) {
  const nameEn = clean(values.nameEn)
  const nameMn = clean(values.nameMn)
  return {
    name: nameEn || nameMn || (values.nameEn === undefined && values.nameMn === undefined ? clean(values.name) : ''),
    nameEn,
    nameMn,
    brand: clean(values.brand),
    model: clean(values.model),
    serialNumber: clean(values.serialNumber),
    categoryId: values.categoryId ?? '',
    description: clean(values.description),
    photo: values.photo || null,
    exists: values.exists !== false,
    calibrationProvider: clean(values.calibrationProvider),
    calibrationCertificateNumber: clean(values.calibrationCertificateNumber),
    calibratedAt: clean(values.calibratedAt),
    calibrationValidUntil: clean(values.calibrationValidUntil),
  }
}

export function validateToolInput(input, { requireProof = false } = {}) {
  const errors = {}
  if (!requireProof && !input.nameEn && !input.nameMn && !input.name) errors.name = 'validation.nameRequired'
  if (!requireProof && !input.categoryId) errors.categoryId = 'validation.categoryRequired'
  if (requireProof && !input.exists) errors.exists = 'validation.existsRequired'
  if (requireProof && !input.photo) errors.photo = 'validation.photoRequired'
  if (input.calibratedAt && input.calibrationValidUntil && input.calibrationValidUntil < input.calibratedAt) {
    errors.calibrationValidUntil = 'validation.calibrationDateOrder'
  }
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
      toolNameEn: tool.nameEn,
      toolNameMn: tool.nameMn,
    }),
  }
}

export function updateTool(store, toolId, input) {
  if (store.users.find((user) => user.id === store.currentUserId)?.role !== 'admin') return store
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
      toolNameEn: updated.nameEn,
      toolNameMn: updated.nameMn,
    }),
  }
}

export function confirmToolPresent(store, toolId, photo) {
  const existing = store.tools.find((tool) => tool.id === toolId)
  if (!existing) return store

  const now = new Date().toISOString()
  const updated = { ...existing, exists: true, confirmationPhoto: photo, updatedAt: now }
  return {
    ...store,
    tools: store.tools.map((tool) => (tool.id === toolId ? updated : tool)),
    history: withHistoryEntry(store, {
      action: 'verified',
      toolId,
      toolCode: existing.code,
      toolName: existing.name,
      toolNameEn: existing.nameEn,
      toolNameMn: existing.nameMn,
    }),
  }
}

export function deleteTool(store, toolId) {
  if (store.users.find((user) => user.id === store.currentUserId)?.role !== 'admin') return store
  const existing = store.tools.find((tool) => tool.id === toolId)
  if (!existing) return store
  return {
    ...store,
    tools: store.tools.filter((tool) => tool.id !== toolId),
  }
}


