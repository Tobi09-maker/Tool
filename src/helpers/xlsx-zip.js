const encoder = new TextEncoder()

const crcTable = (() => {
  const table = new Uint32Array(256)
  for (let index = 0; index < 256; index += 1) {
    let value = index
    for (let bit = 0; bit < 8; bit += 1) value = (value & 1) ? (0xEDB88320 ^ (value >>> 1)) : (value >>> 1)
    table[index] = value >>> 0
  }
  return table
})()

function crc32(bytes) {
  let checksum = 0xFFFFFFFF
  for (const byte of bytes) checksum = crcTable[(checksum ^ byte) & 0xFF] ^ (checksum >>> 8)
  return (checksum ^ 0xFFFFFFFF) >>> 0
}

function littleEndian(size, values) {
  const bytes = new Uint8Array(size)
  const view = new DataView(bytes.buffer)
  values.forEach(([offset, value, width]) => {
    if (width === 2) view.setUint16(offset, value, true)
    else view.setUint32(offset, value, true)
  })
  return bytes
}

function joinBytes(parts) {
  const result = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let offset = 0
  for (const part of parts) {
    result.set(part, offset)
    offset += part.length
  }
  return result
}

export function createZip(files) {
  const localParts = []
  const directoryParts = []
  let offset = 0
  for (const [path, content] of files) {
    const name = encoder.encode(path)
    const data = content instanceof Uint8Array ? content : encoder.encode(content)
    const checksum = crc32(data)
    const local = littleEndian(30, [
      [0, 0x04034B50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, 0, 2], [12, 0x0021, 2],
      [14, checksum, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2], [28, 0, 2],
    ])
    localParts.push(local, name, data)
    const central = littleEndian(46, [
      [0, 0x02014B50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, 0, 2], [14, 0x0021, 2],
      [16, checksum, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2],
      [34, 0, 2], [36, 0, 4], [42, offset, 4],
    ])
    directoryParts.push(central, name)
    offset += local.length + name.length + data.length
  }
  const directory = joinBytes(directoryParts)
  const end = littleEndian(22, [
    [0, 0x06054B50, 4], [4, 0, 2], [6, 0, 2], [8, files.length, 2], [10, files.length, 2],
    [12, directory.length, 4], [16, offset, 4], [20, 0, 2],
  ])
  return joinBytes([...localParts, directory, end])
}
