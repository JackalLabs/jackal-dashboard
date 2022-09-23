// import { TestnetConfig } from '@/interfaces/ITestnetConfig'
// import { FileDetails } from '@/interfaces/IFileDetails'
// import { UploadResp } from '@/interfaces/IUploadResp'
// import { DirFile } from '@/interfaces/IDirFile'
// import { fetchFile } from '@/helpers/fetch'
// import { aesCrypt, exportJackalKey, genIv, genKey, importJackalKey, oneWayString } from '@/helpers/crypt'
import store from '../store'
// import { chunky, readFile, strip } from '@/helpers/teardown'
import { FolderHandler } from 'jackal.js'
//
// /**
//  * Fundamentals
//  */
// export async function retry (fn: any, retries = 3, delay = 250, err: Error|null = null): Promise<any> {
//   if (!retries) {
//     return Promise.reject(err)
//   }
//   return fn().catch(async (err: Error) => {
//     await sleep(delay)
//     return retry(fn, (retries - 1), delay, err)
//   })
// }
// function sleep (ms: number): Promise<void> {
//   const defaultDelay = 1000
//   return new Promise(resolve => setTimeout(resolve, ms || defaultDelay))
// }
//
// /**
//  * File Mutation
//  */
// async function fileAsText (file: File): Promise<string> {
//   const read = await readFile(file)
//   return (new TextDecoder()).decode(read.content)
// }
// async function convertToEncryptedFile (file: File) {
//   const iv = genIv()
//   const key = await genKey()
//   const read = await readFile(file)
//   const chunks = chunky(read.content)
//   chunks.unshift((new TextEncoder()).encode(JSON.stringify(read.meta)).buffer)
//   const encChunks: ArrayBuffer[] = await Promise.all(chunks.map(chunk => aesCrypt(chunk, iv, key, 'encrypt')))
//   return {
//     encFile: await assembleEncryptedFile(encChunks, read.meta.name),
//     iv,
//     key: await exportJackalKey(key)
//   }
// }
// export async function convertToOriginalFile (source: ArrayBuffer, iv: Uint8Array, key: Uint8Array): Promise<File> {
//   const preppedKey = await importJackalKey(key)
//   const preppedIv = Uint8Array.from(Object.values(iv))
//   const decChunks: ArrayBuffer[] = await Promise.all(strip(source).map(chunk => aesCrypt(chunk, preppedIv, preppedKey, 'decrypt')))
//   const rawMeta = decChunks[0]
//   const data = decChunks.slice(1)
//   const meta = JSON.parse((new TextDecoder()).decode(rawMeta))
//   return new File(data, meta.name, meta)
// }
// async function assembleEncryptedFile (parts: ArrayBuffer[], name: string): Promise<File> {
//   const staged: ArrayBuffer[] = []
//   for (let i = 0; i < parts.length; i++) {
//     staged.push(
//       (new TextEncoder()).encode(parts[i].byteLength.toString().padStart(8, '0')).buffer,
//       parts[i]
//     )
//   }
//   return new File(staged, `${await oneWayString(name)}.jkl`, { type: 'text/plain' })
// }
//
// /**
//  * File IO
//  */
// export function upload (file: File, url: string, address: string): Promise<UploadResp> {
//   const data = new FormData()
//   data.append('upload_file', file)
//   data.append('address', address)
//
//   return fetch(`https://${url}/upload`/** /${cfg.address}/${cfg.pkey}/${cfg.skey}` */, {
//     method: 'POST',
//     body: data
//   })
//     .then(async (resp) => {
//       const jsonData = await resp.json()
//       return {
//         ok: resp.ok,
//         statusText: resp.statusText,
//         json: jsonData,
//         name: file.name
//       }
//     })
// }
// export async function singleUpload (file: File, isDir = false): Promise<{contents: string, meta: string;} | undefined> {
//   const { encFile, iv, key } = await convertToEncryptedFile(file)
//   return await upload(encFile, store.getters.getNodeUrl, store.getters.getAddress)
//     .then(async (resp) => {
//       if (!resp.ok) {
//         handleError(resp.statusText, 'Upload Network Error')
//         return
//       }
//       resp.name = file.name
//       resp.json.iv = iv
//       resp.json.key = key
//       resp.json.dir = isDir
//       return {
//         contents: JSON.stringify(resp.json),
//         meta: file.name
//       }
//     })
//     .catch(err => {
//       handleError(err, 'JACKAL requires adblock to be disabled')
//       throw new Error('Something is wrong with singleUpload')
//     })
// }
// export function download (record: FileDetails, url: string): Promise<ArrayBuffer> {
//   return fetch(`https://${url}/download?cid=${record.cid}&dataId=${record.dataId}`)
//     .then(resp => resp.arrayBuffer())
// }

/**
 * Folders
 */
export async function changeFolder (name: string) {
  const { getFileIo, getWhoAmI, getWhereAmI } = store.getters
  if (!getFileIo) throw new Error()
  const dir = await getFileIo.downloadFile(`${getWhereAmI}/${getWhoAmI}/${name}/`, true)
  store.commit('loadFolder', dir)
}

/**
 * Misc
 */
export function truncate (str: string, chars = 20): string {
  return (str.length > chars) ? `${str.substring(0, chars)} ...` : str
}
//
// export function mkDir (whoAmI: string): DirFile {
//   return {
//     whoAmI,
//     dirChildren: [],
//     fileChildren: []
//   }
// }
// export async function initDirs (names: string[]): Promise<void> {
//   const list = await Promise.all(names.map(async (name) => {
//     const newPath = (name.startsWith('secret1')) ? name : `${store.getters.getAddress}${name}`
//     return await getSaveDirData(mkDir(newPath))
//   }))
//
//   const ready = list.reduce((acc, curr) => {
//     acc.contents_list.push(...curr.contents_list)
//     acc.path_list.push(...curr.path_list)
//     return acc
//   }, { contents_list: [], path_list: [] })
//
//   await store.getters.getJackalContract.create_multi(ready)
//     .then((resp: any) => console.dir(resp))
//     .catch((err: any) => {
//       console.error(err)
//     })
// }
// export async function buildDir (name: string): Promise<void> {
//   const newPath = (name.startsWith('secret1')) ? name : `${store.getters.getAddress}${name}`
//   const bitz = newPath.replace(/\/+$/, '').split('/')
//   bitz.pop()
//
//   const vk = getViewingKey()
//   const nodeUrl = store.getters.getNodeUrl
//
//   const scrtData = {
//     contents_list: [] as string[],
//     path_list: [] as string[]
//   }
//
//   // bitz.length > 1 is when u are creating a folder inside of default folders (ex: beta/)
//   if (bitz.length > 1) {
//     await store.getters.getJackalContract.get_contents(vk, `${bitz.join('/')}/`)
//       .then(async (resp: any) => {
//         const record = {
//           ...JSON.parse(resp.file.contents),
//           name: 'fetchedDirectory'
//         }
//         await fetchFile(record, nodeUrl)
//           .then(async (resp: File) => {
//             const read = await fileAsText(resp)
//             const tempDir = JSON.parse(read as string)
//             tempDir.dirChildren.push(newPath)
//             tempDir.dirChildren = [...new Set(tempDir.dirChildren)]
//             tempDir.dirChildren.sort()
//
//             // First we update current dir to have the new folder
//             const { whoAmI } = tempDir
//             const tmpFile = new File([JSON.stringify(tempDir)], whoAmI)
//             const uploadResult = await singleUpload(tmpFile, true) || { contents: '', meta: '' }
//             scrtData.contents_list.push(uploadResult.contents)
//             scrtData.path_list.push(whoAmI)
//
//             // Second we create a new empty folder
//             const config = mkDir(newPath)
//             const secondTmpFile = new File([JSON.stringify(config)], config.whoAmI)
//             const secondUploadResult = await singleUpload(secondTmpFile, true) || { contents: '', meta: '' }
//             scrtData.contents_list.push(secondUploadResult.contents)
//             scrtData.path_list.push(config.whoAmI)
//
//             // Then upload both to contract
//             await store.getters.getJackalContract.create_multi(scrtData)
//           })
//           .catch(err => handleError(err, 'Get parent dir contents failed'))
//       })
//       .catch((err: any) => handleError(err, 'Find parent dir failed'))
//   } else {
//     // this only happens for first time user
//     await saveDir(mkDir(newPath))
//   }
// }
// export async function getSaveDirData (config: DirFile) {
//   const { whoAmI } = config
//   const tmpFile = new File([JSON.stringify(config)], whoAmI)
//   const uploadResult = await singleUpload(tmpFile, true) || { contents: '', meta: '' }
//
//   return {
//     contents_list: [uploadResult.contents],
//     path_list: [whoAmI]
//   }
// }
// export async function saveDir (config: DirFile): Promise<void> {
//   await store.getters.getJackalContract.create_multi(getSaveDirData(config))
//     .then((resp: any) => console.dir(resp))
//     .catch((err: any) => {
//       console.error(err)
//     })
// }
//
// export async function loadDirContents (dirPath: string): Promise<void> {
//   const vk = getViewingKey()
//   const { getJackalContract, getAddress, getNodeUrl } = store.getters
//
//   await getJackalContract.get_contents(vk, `${getAddress}${dirPath}/`)
//     .then(async (res: any) => {
//       const record = {
//         ...JSON.parse(res.file.contents),
//         name: 'fetchedDirectory'
//       }
//       await fetchFile(record, getNodeUrl)
//         .then(async (res) => {
//           const read: string = await fileAsText(res)
//           const dirData = JSON.parse(read)
//
//           const dirs = dirData.dirChildren
//             .map((item: any) => ({
//               name: item.replace(/\/+$/, '').split('/').pop(),
//               path: item.replace(getAddress, '')
//             })) || []
//
//           const files = dirData.fileChildren
//             .map((item: any) => {
//               return {
//                 name: item.name,
//                 type: item.type,
//                 size: item.size,
//                 path: item.path
//               }
//             }) || []
//
//           store.commit('updateCurrentDir', dirData)
//           store.commit('updateCurrentFolders', dirs)
//           store.commit('updateCurrentFiles', files)
//         })
//     })
// }
//

// export async function recursiveList (baseDir: DirFile, url: string, vk: string, cFunc: any): Promise<string[]> {
//   const ret: string[] = [
//     baseDir.whoAmI,
//     ...baseDir.fileChildren
//   ]
//   const subDirs = baseDir.dirChildren
//   if (subDirs.length) {
//     for (let i = 0; i < subDirs.length; i++) {
//       const pulled = await cFunc(vk, subDirs[i])
//         .then(async (resp: any) => {
//           const record = {
//             ...JSON.parse(resp.file.contents),
//             name: 'targetDirectory'
//           }
//           return await fetchFile(record, url)
//             .then(async (file) => {
//               const read = (file) ? await fileAsText(file) : ''
//               return await recursiveList(JSON.parse(read), url, vk, cFunc)
//             })
//         })
//       ret.push(subDirs[i], ...pulled)
//     }
//   }
//   return [...new Set(ret)].filter(val => val.length >= 0)
// }
// export async function deleteTarget (targetDir: string, url: string, vk: string, cFunc: any): Promise<string[]> {
//   return await cFunc(vk, targetDir)
//     .then(async (resp: any) => {
//       const record = {
//         ...JSON.parse(resp.file.contents),
//         name: 'targetDirectory'
//       }
//       return await fetchFile(record, url)
//         .then(async (file) => {
//           const read = (file) ? await fileAsText(file) : ''
//           return await recursiveList(JSON.parse(read), url, vk, cFunc)
//         })
//     })
// }
// export function getViewingKey (): string | undefined {
//   return viewingKeyManager.get(store.getters.getJackalContractAddress)
// }
// export function handleError (err: any, msg: string): void {
//   console.warn(msg)
//   console.error(err)
// }

// /**
//  * Keplr Config
//  */
// export const testnetConfig: TestnetConfig = {
//   chainId: 'pulsar-2',
//   chainName: 'Secret | Pulsar-2',
//   rpc: 'https://testnet-rpc.roninventures.io',
//   rest: 'https://testnet-api.roninventures.io',
//   bip44: {
//     coinType: 529
//   },
//   coinType: 529,
//   stakeCurrency: {
//     coinDenom: 'SCRT',
//     coinMinimalDenom: 'uscrt',
//     coinDecimals: 6
//   },
//   bech32Config: {
//     bech32PrefixAccAddr: 'secret',
//     bech32PrefixAccPub: 'secretpub',
//     bech32PrefixValAddr: 'secretvaloper',
//     bech32PrefixValPub: 'secretvaloperpub',
//     bech32PrefixConsAddr: 'secretvalcons',
//     bech32PrefixConsPub: 'secretvalconspub'
//   },
//   currencies: [
//     {
//       coinDenom: 'SCRT',
//       coinMinimalDenom: 'uscrt',
//       coinDecimals: 6
//     }
//   ],
//   feeCurrencies: [
//     {
//       coinDenom: 'SCRT',
//       coinMinimalDenom: 'uscrt',
//       coinDecimals: 6
//     }
//   ],
//   gasPriceStep: {
//     low: 0.1,
//     average: 0.25,
//     high: 0.4
//   },
//   features: ['secretwasm']
// }
