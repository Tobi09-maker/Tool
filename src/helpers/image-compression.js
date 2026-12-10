const MAX_EDGE_PX = 800
const JPEG_QUALITY = 0.8

export async function compressImage(file) {
  let imageSource
  let width
  let height
  let bitmap

  if (typeof createImageBitmap === 'function') {
    try {
      bitmap = await createImageBitmap(file)
      imageSource = bitmap
      width = bitmap.width
      height = bitmap.height
    } catch {
      // Fall back for formats unsupported by createImageBitmap.
    }
  }

  if (!imageSource) {
    const imageUrl = URL.createObjectURL(file)
    try {
      const image = new Image()
      await new Promise((resolve, reject) => {
        image.onload = resolve
        image.onerror = reject
        image.src = imageUrl
      })
      imageSource = image
      width = image.naturalWidth
      height = image.naturalHeight
    } finally {
      URL.revokeObjectURL(imageUrl)
    }
  }

  const scale = Math.min(1, MAX_EDGE_PX / Math.max(width, height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width * scale))
  canvas.height = Math.max(1, Math.round(height * scale))
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Image editing is unavailable.')
  context.drawImage(imageSource, 0, 0, canvas.width, canvas.height)
  bitmap?.close()
  return canvas.toDataURL('image/jpeg', JPEG_QUALITY)
}
