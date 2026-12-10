export const NOTIFICATION_DATE_KEY = 'toolbox.calibrationNotification.lastDate'

export function getNotificationPermission() {
  if (typeof window === 'undefined' || !('Notification' in window) || !window.isSecureContext) return 'unsupported'
  return window.Notification.permission
}
