import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useToolData } from '@/hooks/use-tool-data.js'
import { formatDateTime, translate } from '@/helpers/translations.js'
import { updateSettings } from '@/helpers/admin-actions.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const { store, commit } = useToolData()
  const language = store?.settings.language ?? 'en'
  const theme = store?.settings.theme ?? 'system'
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  const isDark = theme === 'dark' || (theme === 'system' && systemDark)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const root = document.documentElement
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      setSystemDark(media.matches)
      root.classList.add('theme-transition')
      root.classList.toggle('dark', theme === 'dark' || (theme === 'system' && media.matches))
      window.setTimeout(() => root.classList.remove('theme-transition'), 300)
    }
    applyTheme()
    media.addEventListener('change', applyTheme)
    return () => media.removeEventListener('change', applyTheme)
  }, [theme])

  const setLanguage = useCallback(
    (next) => commit((current) => updateSettings(current, { language: next })),
    [commit],
  )

  const setTheme = useCallback(
    (next) => commit((current) => updateSettings(current, { theme: next })),
    [commit],
  )

  const value = useMemo(
    () => ({
      language,
      theme,
      isDark,
      setLanguage,
      setTheme,
      t: (key, vars) => translate(language, key, vars),
      formatDate: (iso) => formatDateTime(language, iso),
    }),
    [language, theme, isDark, setLanguage, setTheme],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp must be used inside AppProvider')
  return value
}
