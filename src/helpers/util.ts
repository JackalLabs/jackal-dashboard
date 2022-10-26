import store from '../store'

/**
 * Folders
 */
// export async function changeFolder (name: string) {
//   const { getFileIo, getHexAddress } = store.getters
//   const hexTarget = store.commit('determineChildMerkle', name)
//   const dir = await getFileIo.downloadFile(hexTarget, getHexAddress, true)
//   store.commit('loadFolder', dir)
// }

/**
 * Misc
 */
export function truncate (str: string, chars = 20): string {
  return (str.length > chars) ? `${str.substring(0, chars)} ...` : str
}

export function formatFileSize (size: number) {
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
