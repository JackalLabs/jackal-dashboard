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
  return parts
}
