import FileBuffer from '@/interfaces/IFileBuffer'

export async function readFile (file: File): Promise<FileBuffer> {
  const meta = {
    lastModified: file.lastModified as number,
    name: file.name,
    type: file.type
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      resolve({
        meta,
        content: (reader.result) ? reader.result as ArrayBuffer : new ArrayBuffer(0)
      })
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

export function chunky (source: ArrayBuffer, chunkSize = 33554432 /** in bytes */): ArrayBuffer[] {
  const len = source.byteLength
  const count = Math.ceil(len / chunkSize)

  if (count === 1) {
    return [source]
  } else {
    const ret = []
    for (let i = 0; i < count; i++) {
      const startIndex = i * chunkSize
      const endIndex = (i + 1) * chunkSize
      ret.push(source.slice(startIndex, endIndex))
    }
    return ret
  }
}

export function strip (source: ArrayBuffer): ArrayBuffer[] {
  const parts: ArrayBuffer[] = []
  for (let i = 0; i + 1 < source.byteLength;) {
    const offset = i + 8
    const segSize = Number((new TextDecoder()).decode(source.slice(i, offset)))
    const last = offset + segSize
    const segment = source.slice(offset, last)
    parts.push(segment)
    i = last
  }
  console.log(parts)
  return parts
}
