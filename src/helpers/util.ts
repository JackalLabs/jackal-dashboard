import { toast } from 'vue3-toastify'
import JSZip from 'jszip'
import { IBaseMetaData, IFileMetaData, IFolderMetaData, IShareMetaData, IStorageHandler } from '@jackallabs/jackal.js'
import * as path from 'path'

/**
 * Misc
 */
export function truncate (str: string, chars = 20): string {
  return str.length > chars ? `${str.substring(0, chars)} ...` : str
}

export function standardizeName (name: string): string {

  return name.length > 20
    ? `${name.substring(0, 12)}...${name.substring(
      name.length,
      name.length - 12
    )}`
    : name
}

export function sortStandard (a: string, b: string): -1 | 0 | 1 {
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

export function sortReversed (a: string, b: string): -1 | 0 | 1 {
  return sortStandard(b, a)
}

export function formatFileSize (size: number): string {
  // raw size is in Bytes
  let fileSize: number
  let fileUnit: string
  switch (true) {
    case size >= 1000000000000:
      fileSize = size / 1000000000000
      fileUnit = 'TB'
      break
    case size >= 1000000000:
      fileSize = size / 1000000000
      fileUnit = 'GB'
      break
    case size >= 1000000:
      fileSize = size / 1000000
      fileUnit = 'MB'
      break
    case size >= 1000:
      fileSize = size / 1000
      fileUnit = 'KB'
      break
    default:
      fileSize = size
      fileUnit = 'B'
  }
  return `${fileSize.toFixed(2)} ${fileUnit}`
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

export function toggleAriaExpanded (
  dataElement: Element,
  target: Element
): boolean {
  if (target.getAttribute('aria-expanded') === 'true') {
    target.setAttribute('aria-expanded', 'false')
    dataElement.setAttribute('data-options', '')
    return false
  } else {
    target.setAttribute('aria-expanded', 'true')
    dataElement.setAttribute('data-options', 'active')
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

export function condenseStorageNumbers (rawNumber: string | number) {
  const workingNumber = Number(rawNumber) || 0
  let final: number
  let denom: string
  switch (true) {
    case workingNumber >= 1000000000000000:
      final = workingNumber / 1000000000000000
      denom = 'pb'
      break
    case workingNumber >= 1000000000000:
      final = workingNumber / 1000000000000
      denom = 'tb'
      break
    case workingNumber >= 1000000000:
      final = workingNumber / 1000000000
      denom = 'gb'
      break
    case workingNumber >= 1000000:
      final = workingNumber / 1000000
      denom = 'mb'
      break
    case workingNumber >= 1000:
      final = workingNumber / 1000
      denom = 'kb'
      break
    default:
      final = workingNumber
      denom = 'b'
      break
  }
  return `${final.toLocaleString(undefined, {
    maximumFractionDigits: 2
  })}${denom}`
}

export function condenseLargeNumbers (rawNumber: string | number, base?: number) {
  const ujkl = 1000000
  const workingNumber = (Number(rawNumber) || 0) / (base || ujkl)
  let final: number
  let denom: string
  switch (true) {
    case workingNumber >= 1000000000000:
      final = workingNumber / 1000000000000
      denom = 't'
      break
    case workingNumber >= 1000000000:
      final = workingNumber / 1000000000
      denom = 'b'
      break
    case workingNumber >= 1000000:
      final = workingNumber / 1000000
      denom = 'm'
      break
    case workingNumber >= 1000:
      final = workingNumber / 1000
      denom = 'k'
      break
    default:
      final = workingNumber
      denom = ''
      break
  }
  return `${final.toLocaleString(undefined, {
    maximumFractionDigits: 2
  })}${denom}`
}

export function storageAsRawUsd (years: number, tb: number, ref: boolean): number {

    if (years < 1) {
    const mod = ref ? 0.90 : 1
    switch (true) {
      case tb >= 20:
        return years * tb * 150 * mod
      case tb >= 5:
        return years * tb * 168 * mod
      default:
        return years * tb * 180 * mod
    }
  } else {
    const mod = ref ? 0.95 : 1
    switch (true) {
      case tb >= 20:
        return years * tb * 125 * mod
      case tb >= 5:
        return years * tb * 140 * mod
      default:
        return years * tb * 150 * mod
    }
  }
}

export function storageAsUsd (years: number, tb: number, ref: boolean): string {
  const usd = storageAsRawUsd(years, tb, ref)
  return usd.toLocaleString(undefined, {
    maximumFractionDigits: 2
  })
}

export function storageAsJkl (years: number, tb: number, jklPrice: number, ref: boolean): string {
  const usd = storageAsRawUsd(years, tb, ref)
  return `~${(usd / jklPrice).toLocaleString(undefined, {
    maximumFractionDigits: 2
  })} JKL`
}

export function formatBytes (bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0'
  while (bytes >= 1024) {
    bytes /= 1024
  }

  return `${bytes.toFixed(1)}`
}

export function formatBytesUnits (bytes: number): string {
  const units = ['bytes', 'kb', 'mb', 'gb', 'tb']
  let unitIndex = 0

  while (bytes >= 1024 && unitIndex < units.length - 1) {
    bytes /= 1024
    unitIndex++
  }

  return `${units[unitIndex]}`
}

export function bytesString (bytes: number) {
  return `${formatBytes(bytes)} ${formatBytesUnits(bytes)}`
}

export async function DownloadFile (selected: Array<IBaseMetaData>, storage: IStorageHandler, address: string, key?: string) {
  console.log("SELECTED", selected)
  console.log(selected, selected.length)
  if (selected.length === 0) {
    toast('Can\'t download "nothing"')
    return
  }
  let onlyFiles, files
  if (isFileMetaData(selected[0])) {
    files = true
    onlyFiles = selected.filter((item) => isFileMetaData(item))
  } else if (isShareMetaData(selected[0])) {
    files = false
    onlyFiles = selected.filter((item) => isShareMetaData(item))
  } else {
    toast('Can\'t download "nothing"')
    return
  }

  if (onlyFiles.length === 0) {
    toast('Can\'t download "nothing"')
    return
  }

  if (onlyFiles.length === 1) {
    let file: File
    if (files) {
      console.log("it is one single file!")
      const one = onlyFiles[0] as IFileMetaData
      file = await toast.promise(
        storage.downloadByUlid({userAddress: address ,ulid: one.ulid, trackers: { progress: 0, chunks: [] }, linkKey: key}),
        {
          pending: 'Downloading file...',
          error: 'Could not download file',
          success: 'Downloaded file!'
        }
      )
    } else {
      if ('isFile' in onlyFiles[0] && onlyFiles[0].isFile) {
        const one = onlyFiles[0] as IShareMetaData
        file = await toast.promise(
          storage.downloadByUlid({userAddress: one.owner, ulid: one.pointsTo, trackers: {progress: 0, chunks: [] }, linkKey: key}),
          {
            pending: 'Downloading file...',
            error: 'Could not download file',
            success: 'Downloaded file!'
          }
        )
      } else {
        toast('Can\'t download shared folder')
        return
      }
    }

    const aTag: any = document.createElement('a')
    aTag.href = URL.createObjectURL(file)
    aTag.download = file.name
    aTag.target = 'download-shell'
    aTag.click()
    URL.revokeObjectURL(aTag.href)
    return
  }

  if (onlyFiles.length > 1) {
    // Zip multiple files
    const zip = new JSZip() // Assuming JSZip is available
    const filePromises = onlyFiles.map(async (item) => {
      let file: File
      if (files) {
        const one = item as IFileMetaData
        file = await toast.promise(
          storage.downloadByUlid({userAddress: address, ulid: one.ulid, trackers: {progress: 0, chunks: [] }, linkKey: key}),
          {
            pending: `Downloading ${one.fileMeta.name}...`,
            error: `Could not download ${one.fileMeta.name}`,
            success: `Downloaded ${one.fileMeta.name}!`
          }
        )
      } else {
        const one = item as IShareMetaData
        file = await toast.promise(
          storage.downloadByUlid({userAddress: one.owner, ulid: one.pointsTo, trackers: { progress: 0, chunks: [] }, linkKey: key}),
          {
            pending: `Downloading ${one.name}...`,
            error: `Could not download ${one.name}`,
            success: `Downloaded ${one.name}!`
          }
        )
      }

      // Add file to zip
      zip.file(file.name, file)
    })

    // Wait for all files to be downloaded and added to the zip
    const results = await Promise.allSettled(filePromises)
    const failures = results.filter((r) => r.status === 'rejected')
    if (failures.length > 0) {
      toast(`${failures.length} file(s) failed to download`)
    }
    if (failures.length === results.length) {
      toast('All downloads failed')
      return
    }

    // Generate the zip file
    const content = await zip.generateAsync({ type: 'blob' })

    const aTag: HTMLAnchorElement = document.createElement('a')
    aTag.href = URL.createObjectURL(content)
    aTag.download = 'files.zip' // Name of the zip file
    aTag.target = 'download-shell'
    aTag.click()
    URL.revokeObjectURL(aTag.href)
  }
}


export function isFolderMetaData (item: IBaseMetaData): item is IFolderMetaData {
  return 'whoAmI' in item
}

export function isFileMetaData (item: IBaseMetaData): item is IFileMetaData {
  return 'fileMeta' in item
}

export function isShareMetaData (item: IBaseMetaData): item is IShareMetaData {
  return 'isFile' in item
}

export function compareFileMetaData (check: IBaseMetaData, known: IFileMetaData): boolean {
  if (isFileMetaData(check)) {
    return check.ulid === known.ulid
  }
  return false
}

export function compareShareMetaData (check: IBaseMetaData, known: IShareMetaData): boolean {
  if (isShareMetaData(check)) {
    return check.ulid === known.ulid
  }
  return false
}

export function getMetaName (item: IBaseMetaData): string {
  if (isFileMetaData(item)) {
    return item.fileMeta.name
  }

  if (isFolderMetaData(item)) {
    return item.whoAmI
  }

  if (isShareMetaData(item)) {
    return item.name
  }

  return ''
}

export function getMetaUlid (item: IBaseMetaData, parentUlid: string, ownerAddress: string, storage?: IStorageHandler): string {
  if (isFileMetaData(item)) {
    return item.ulid
  }

  if (isFolderMetaData(item)) {

    if (storage) {
      const newPath = path.join(parentUlid, item.whoAmI)
      console.log(newPath, ownerAddress)
      return storage.findUlid(newPath, ownerAddress)
    }

    return ""
  }

  return ''
}

export function getMetaSize (item: IBaseMetaData): number {
  if (isFileMetaData(item)) {
    return item.fileMeta.size
  }

  return 0
}