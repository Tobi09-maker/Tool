import logoUrl from '@/components/assets/logos/hasu-dayan-logo.png'
import { createZip } from '@/helpers/xlsx-zip.js'
import { workbookFiles } from '@/helpers/tool-register-workbook.js'

async function loadLogoPng() {
  const response = await fetch(logoUrl)
  if (!response.ok) throw new Error('Could not load the company logo.')
  return new Uint8Array(await response.arrayBuffer())
}

function getToolsInCodeOrder(store) {
  return [...store.tools].sort((first, second) =>
    first.code.localeCompare(second.code, undefined, { numeric: true }),
  )
}

function saveWorkbook(bytes) {
  const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `tool-register-${new Date().toISOString().slice(0, 10)}.xlsx`
  link.style.display = 'none'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function downloadToolRegister(store) {
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  if (currentUser?.role !== 'admin') return false
  const logoPng = await loadLogoPng()
  const bytes = createZip(workbookFiles(getToolsInCodeOrder(store), logoPng))
  saveWorkbook(bytes)
  return true
}
