import { BellRing, CalendarClock } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { displayToolName, formatDateOnly } from '@/helpers/translations.js'
import { getNotificationPermission, NOTIFICATION_DATE_KEY } from '@/helpers/calibration-notifications.js'

const REMINDER_WINDOW_DAYS = 4

function localDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function daysUntil(dateValue, today) {
  const [year, month, day] = dateValue.split('-').map(Number)
  const [todayYear, todayMonth, todayDay] = today.split('-').map(Number)
  const expiry = Date.UTC(year, month - 1, day)
  const todayDate = Date.UTC(todayYear, todayMonth - 1, todayDay)
  return Math.floor((expiry - todayDate) / 86400000)
}

export function CalibrationReminders({ tools }) {
  const { t, language } = useApp()
  const [today, setToday] = useState(() => localDateKey())
  const [permission, setPermission] = useState(getNotificationPermission)
  const reminders = useMemo(() => tools
    .filter((tool) => tool.calibrationValidUntil)
    .map((tool) => ({ tool, days: daysUntil(tool.calibrationValidUntil, today) }))
    .filter(({ days }) => days >= 0 && days <= REMINDER_WINDOW_DAYS)
    .sort((first, second) => first.days - second.days), [tools, today])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextToday = localDateKey()
      setToday((current) => current === nextToday ? current : nextToday)
    }, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const syncPermission = () => setPermission(getNotificationPermission())
    window.addEventListener('focus', syncPermission)
    window.addEventListener('toolbox-notification-permission', syncPermission)
    return () => {
      window.removeEventListener('focus', syncPermission)
      window.removeEventListener('toolbox-notification-permission', syncPermission)
    }
  }, [])

  useEffect(() => {
    if (permission !== 'granted' || reminders.length === 0) return
    try {
      if (window.localStorage.getItem(NOTIFICATION_DATE_KEY) === today) return
      const lines = reminders.slice(0, 4).map(({ tool, days }) => (
        days === 0
          ? t('calibration.notificationToday', { name: displayToolName(tool, language) })
          : t('calibration.notificationInDays', { name: displayToolName(tool, language), days })
      ))
      if (reminders.length > 4) lines.push(t('calibration.notificationMore', { count: reminders.length - 4 }))
      window.localStorage.setItem(NOTIFICATION_DATE_KEY, today)
      void (async () => {
        try {
          const title = t('calibration.notificationTitle')
          const options = { body: lines.join('\n') }
          if ('serviceWorker' in navigator) {
            const registration = await navigator.serviceWorker.ready
            if (typeof registration.showNotification === 'function') {
              await registration.showNotification(title, options)
            } else {
              new window.Notification(title, options)
            }
          } else {
            new window.Notification(title, options)
          }
        } catch {
          window.localStorage.removeItem(NOTIFICATION_DATE_KEY)
        }
      })()
    } catch {
      // The in-app reminder remains available if browser notifications are blocked.
    }
  }, [permission, reminders, t, today])

  async function enableNotifications() {
    try {
      const nextPermission = await window.Notification.requestPermission()
      setPermission(nextPermission)
      window.dispatchEvent(new Event('toolbox-notification-permission'))
    } catch {
      setPermission('denied')
      window.dispatchEvent(new Event('toolbox-notification-permission'))
    }
  }

  if (reminders.length === 0) return null

  return (
    <section role="status" aria-label={t('calibration.remindersTitle')} className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
            <CalendarClock className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold tracking-tight">{t('calibration.remindersTitle')}</h2>
            <ul className="mt-2 flex flex-col gap-1.5">
              {reminders.map(({ tool, days }) => (
                <li key={tool.id} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <Link to={`/tools/${tool.code}`} className="font-medium underline decoration-primary/40 underline-offset-2 hover:text-primary">
                    {displayToolName(tool, language)}
                  </Link>
                  <span className="text-muted-foreground">
                    {days === 0
                      ? t('calibration.reminderToday')
                      : t('calibration.reminderInDays', { days })}
                    {` · ${formatDateOnly(language, tool.calibrationValidUntil)}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {permission === 'default' && (
          <Button type="button" variant="outline" size="sm" onClick={enableNotifications} className="shrink-0 border-amber-500/30 bg-card">
            <BellRing aria-hidden="true" />
            {t('calibration.enableNotifications')}
          </Button>
        )}
      </div>
    </section>
  )
}
