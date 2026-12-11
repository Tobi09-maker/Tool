import { createId, formatToolCode } from './tool-actions.js'

const DAY_MS = 24 * 60 * 60 * 1000

export const DEFAULT_SETTINGS = { language: 'en', theme: 'dark', themeDefaultMigrated: true }

const SEED_USERS = [
  { id: 'user-demo', name: 'Demo User', email: 'demo@toolbox.local', phone: '', department: 'Operations', role: 'admin' },
  { id: 'user-saruul', name: 'Saruul Batbayar', email: 'saruul.b@example.com', phone: '', department: 'Maintenance', role: 'member' },
  { id: 'user-temuulen', name: 'Temuulen Ganbold', email: 'temuulen.g@example.com', phone: '', department: 'Field crew', role: 'member' },
]

const SEED_CATEGORIES = [
  { id: 'cat-power', labelKey: 'category.powerTools' },
  { id: 'cat-hand', labelKey: 'category.handTools' },
  { id: 'cat-electronics', labelKey: 'category.electronics' },
  { id: 'cat-measure', labelKey: 'category.measuring' },
  { id: 'cat-garden', labelKey: 'category.garden' },
  { id: 'cat-other', labelKey: 'category.other' },
]

const SEED_TOOLS = [
  { name: 'Cordless drill', brand: 'Makita', model: 'DHP484', serialNumber: 'MK-DHP-20413', categoryId: 'cat-power', description: 'Two batteries and a carry case.', daysAgo: 30 },
  { name: 'Digital caliper', brand: 'Mitutoyo', model: '500-196-30', serialNumber: 'MT-22908', categoryId: 'cat-measure', description: '150 mm, IP67 rated.', daysAgo: 22 },
  { name: 'Rotary laser level', brand: 'Bosch', model: 'GLL 3-80', serialNumber: 'BS-GLL-7741', categoryId: 'cat-measure', description: '', daysAgo: 9 },
  { name: 'Hedge trimmer', brand: 'Stihl', model: 'HS 45', serialNumber: 'ST-HS45-1182', categoryId: 'cat-garden', description: 'Blade guard checked in March.', daysAgo: 4 },
  { name: 'Torque wrench', brand: 'Gedore', model: '1 R 24', serialNumber: 'GD-5520', categoryId: 'cat-hand', description: '', daysAgo: 1 },
]

export function createSeedStore() {
  const tools = SEED_TOOLS.map((item, index) => {
    const createdAt = new Date(Date.now() - item.daysAgo * DAY_MS).toISOString()
    return {
      id: `seed-tool-${index + 1}`,
      code: formatToolCode(index + 1),
      name: item.name,
      brand: item.brand,
      model: item.model,
      serialNumber: item.serialNumber,
      categoryId: item.categoryId,
      description: item.description,
      photo: null,
      exists: true,
      registeredById: 'user-demo',
      createdAt,
      updatedAt: createdAt,
    }
  }).reverse()

  const history = tools.map((tool) => ({
    id: createId(),
    action: 'created',
    toolId: tool.id,
    toolCode: tool.code,
    toolName: tool.name,
    actorId: 'user-demo',
    at: tool.createdAt,
  }))

  return {
    version: 1,
    sequence: SEED_TOOLS.length,
    currentUserId: 'user-demo',
    users: SEED_USERS.map((user) => ({ ...user })),
    categories: SEED_CATEGORIES.map((category) => ({ ...category })),
    tools,
    history,
    settings: { ...DEFAULT_SETTINGS },
  }
}
