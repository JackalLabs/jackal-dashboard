/**
 * Misc
 */
export function truncate (str: string, chars = 20): string {
  return (str.length > chars) ? `${str.substring(0, chars)} ...` : str
}
export function standardizeName (name: string): string {
  return (name.length > 25) ? `${name.substring(0, 12)}...${name.substring(name.length, name.length - 12)}` : name
}
export function sortStandard(a: string, b: string): -1 | 0 | 1 {
  const A = a.toLowerCase()
  const B = b.toLowerCase()
  if (A < B) {
    return -1
  } else if (A > B) {
    return 1
  } else {
    return 0
  }
}
export function sortReversed(a: string, b: string): -1 | 0 | 1 {
  return sortStandard(b, a)
}
export function formatFileSize (size: number): string {
  // raw size is in Bytes
  let fileSize
  let fileUnit
  if (size > 1073741824) {
    fileSize = size / 1073741824
    fileUnit = 'GB'
  } else if (size > 1048576) {
    fileSize = size / 1048576
    fileUnit = 'MB'
  } else if (size > 1024) {
    fileSize = size / 1024
    fileUnit = 'KB'
  } else {
    fileSize = size
    fileUnit = 'B'
  }
  return `${fileSize.toFixed(2)} ${fileUnit}`
}
export function parseExpiration (blockCount: number, ): string {
  // TODO
  return ''
}
export async function setDelay (amt: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, Number(amt)))
}
export function downloadAsFile (file: File) {
  const aTag: any = document.createElement('a')
  aTag.href = URL.createObjectURL(file)
  aTag.download = file.name
  aTag.target = 'download-shell'
  aTag.click()
  URL.revokeObjectURL(aTag.href)
}

export function toggleAriaExpanded (dataElement: Element, target: Element): boolean {
  if (target.getAttribute('aria-expanded') === 'true') {
    target.setAttribute('aria-expanded', 'false')
    dataElement.setAttribute('data-options','')
    return false
  } else {
    target.setAttribute('aria-expanded', 'true')
    dataElement.setAttribute('data-options','active')
    return true
  }
}
export function toggleAriaSelected (target: HTMLElement): boolean {
  if (target.getAttribute('aria-selected') === 'true') {
    target.setAttribute('aria-selected', 'false')
    return false
  } else {
    target.setAttribute('aria-selected', 'true')
    return true
  }
}
export function readLocalStorage (tag: string): string | null {
  return localStorage.getItem(tag)
}
export function writeLocalStorage (tag: string, value: string): void {
  localStorage.setItem(tag, value)
}
export function resetLocalStorage (): void {
  localStorage.clear()
}
