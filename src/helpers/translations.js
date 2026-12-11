import { enCore } from '@/helpers/translations/en-core.js'
import { enApp } from '@/helpers/translations/en-app.js'
import { mnCore } from '@/helpers/translations/mn-core.js'
import { mnApp } from '@/helpers/translations/mn-app.js'

const messages = {
  en: { ...enCore, ...enApp },
  mn: { ...mnCore, ...mnApp },
}
export const LANGUAGES = ['en', 'mn']

export function translate(language, key, vars) {
  const dictionary = messages[language] ?? messages.en
  const template = dictionary[key] ?? messages.en[key] ?? key
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match,
  )
}

export function formatDateTime(language, iso) {
  return new Intl.DateTimeFormat(language === 'mn' ? 'mn-MN' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso))
}

export function formatDateOnly(language, date) {
  if (!date) return ''
  const [year, month, day] = date.split('-').map(Number)
  return new Intl.DateTimeFormat(language === 'mn' ? 'mn-MN' : 'en-US', {
    dateStyle: 'medium',
  }).format(new Date(year, month - 1, day))
}

export function categoryLabel(category, t) {
  return category.labelKey ? t(category.labelKey) : category.name
}

export function displayToolName(item, language = 'en') {
  const english = item?.nameEn ?? item?.toolNameEn ?? ''
  const mongolian = item?.nameMn ?? item?.toolNameMn ?? ''
  const legacy = item?.name ?? item?.toolName ?? ''
  return language === 'mn'
    ? mongolian || english || legacy
    : english || mongolian || legacy
}
