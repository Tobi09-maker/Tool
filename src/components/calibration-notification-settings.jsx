import { BellRing } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { getNotificationPermission } from '@/helpers/calibration-notifications.js'

export function CalibrationNotificationSettings() {
  const { t } = useApp()
  const [permission, setPermission] = useState(getNotificationPermission)

  async function enableNotifications() {
    try {
      setPermission(await window.Notification.requestPermission())
      window.dispatchEvent(new Event('toolbox-notification-permission'))
    } catch {
      setPermission('denied')
      window.dispatchEvent(new Event('toolbox-notification-permission'))
    }
  }

  return <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm md:p-6">
    <h2 className="text-sm font-semibold">{t('calibration.remindersTitle')}</h2>
    <p className="mt-1 text-sm text-muted-foreground">{t('calibration.reminderDescription')}</p>
    <div className="mt-4">
      {permission === 'granted' ? (
        <p role="status" className="text-sm font-medium text-emerald-700 dark:text-emerald-300">{t('calibration.notificationsEnabled')}</p>
      ) : permission === 'denied' ? (
        <p role="status" className="text-sm text-muted-foreground">{t('calibration.notificationsDenied')}</p>
      ) : permission === 'unsupported' ? (
        <p role="status" className="text-sm text-muted-foreground">{t('calibration.notificationsUnsupported')}</p>
      ) : (
        <Button type="button" variant="outline" onClick={enableNotifications}><BellRing aria-hidden="true" />{t('calibration.enableNotifications')}</Button>
      )}
    </div>
  </section>
}
