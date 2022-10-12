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
