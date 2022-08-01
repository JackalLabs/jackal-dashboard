import { TestnetConfig } from '@/interfaces/ITestnetConfig'
import { UploadCfg } from '@/interfaces/IUploadCfg'
import { FileDetails } from '@/interfaces/IFileDetails'
import { UploadResp } from '@/interfaces/IUploadResp'
// import { DownloadedFileBundle } from '@/interfaces/IDownloadedFileBundle'
import { DirFile } from '@/interfaces/IDirFile'
import { fetchFile } from '@/helpers/fetch'
import {aesCrypt, genIv, genKey, oneWayString} from '@/helpers/crypt'
import store from '../store'
import { viewingKeyManager } from '@stakeordie/griptape.js'
import {chunky, readFile, strip} from "@/helpers/teardown";

export async function retry (fn: any, retries = 3, delay = 250, err: Error|null = null): Promise<any> {
  if (!retries) {
    return Promise.reject(err)
  }
  return fn().catch(async (err: Error) => {
    await sleep(delay)
    return retry(fn, (retries - 1), delay, err)
  })
}
function sleep (ms: number): Promise<void> {
  const defaultDelay = 1000
  return new Promise(resolve => setTimeout(resolve, ms || defaultDelay))
}
async function fileAsText(file: File) {
  const read = await readFile(file)
  return (new TextDecoder()).decode(read.content)
}
// export async function readFile (file: Blob, mode: string): Promise<ArrayBuffer | string | null> {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader()
//     reader.onload = () => {
//       resolve(reader.result)
//     }
//     reader.onerror = reject;
//     (mode.toLowerCase() === 'buffer') ? reader.readAsArrayBuffer(file) : reader.readAsText(file)
//   })
// }
export function upload (file: File, url: string, cfg: UploadCfg): Promise<UploadResp> {
  const data = new FormData()
  data.append('upload_file', file)
  data.append('address', cfg.address)
  data.append('pkey', cfg.pkey)
  data.append('skey', cfg.skey)

  return fetch(`https://${url}/upload`/** /${cfg.address}/${cfg.pkey}/${cfg.skey}` */, {
    method: 'POST',
    body: data
  })
    .then(async (resp) => {
      const jsonData = await resp.json()
      return {
        ok: resp.ok,
        statusText: resp.statusText,
        json: jsonData,
        name: file.name
      }
    })
}
export function download (record: FileDetails, url: string): Promise<ArrayBuffer> {
  return fetch(`https://${url}/download?cid=${record.cid}&dataId=${record.dataId}`)
    .then(resp => resp.arrayBuffer())
    // .then(resp => ({
    //   file: resp,
    //   name: record.name
    // }))
}

export function truncate (str: string, chars = 20): string {
  return (str.length > chars) ? `${str.substring(0, chars)} ...` : str
}

export function mkDir (whoAmI: string): DirFile {
  return {
    whoAmI,
    dirChildren: [],
    fileChildren: []
  }
}

export const buildDir = async (name: string) => {
  const newPath = (name.startsWith('secret1')) ? name : `${store.getters.getAddress}${name}`
  const bitz = newPath.replace(/\/+$/, '').split('/')
  bitz.pop()

  const vk = getViewingKey()
  const nodeUrl = store.getters.getNodeUrl

  const scrtData = {
    contents_list: [] as string[],
    path_list: [] as string[],
    pkey_list: [] as string[],
    skey_list: [] as string[]
  }

  // bitz.length > 1 is when u are creating a folder inside of default folders (ex: beta/)
  if (bitz.length > 1) {
    await store.getters.getJackalContract.get_contents(vk, `${bitz.join('/')}/`)
      .then(async (resp: any) => {
        const record = {
          ...JSON.parse(resp.file.contents),
          name: 'fetchedDirectory'
        }
        await fetchFile(record, nodeUrl)
          .then(async (resp: File) => {
            const read = await fileAsText(resp)
            const tempDir = JSON.parse(read as string)
            tempDir.dirChildren.push(newPath)
            tempDir.dirChildren = [...new Set(tempDir.dirChildren)]
            tempDir.dirChildren.sort()

            // First we update current dir to have the new folder
            const { whoAmI } = tempDir
            const tmpFile = new File([JSON.stringify(tempDir)], whoAmI)
            const uploadResult = await singleUpload(tmpFile, true)
            scrtData.contents_list.push(uploadResult!.contents)
            scrtData.path_list.push(whoAmI)
            scrtData.pkey_list.push(uploadResult!.pkey)
            scrtData.skey_list.push(uploadResult!.skey)

            // Second we create a new empty folder
            const config = {
              whoAmI: newPath,
              dirChildren: [],
              fileChildren: []
            }
            const secondTmpFile = new File([JSON.stringify(config)], config.whoAmI)
            const secondUploadResult = await singleUpload(secondTmpFile, true)
            scrtData.contents_list.push(secondUploadResult!.contents)
            scrtData.path_list.push(config.whoAmI)
            scrtData.pkey_list.push(secondUploadResult!.pkey)
            scrtData.skey_list.push(secondUploadResult!.skey)

            // Then upload both to contract
            await store.getters.getJackalContract.create_multi(scrtData)
          })
          .catch(err => handleError(err, 'Get parent dir contents failed'))
      })
      .catch((err: any) => handleError(err, 'Find parent dir failed'))
  } else {
    // this only happens for first time user
    await saveDir({
      whoAmI: newPath,
      dirChildren: [],
      fileChildren: []
    })
  }
}

export const saveDir = async (config: any) => {
  const { whoAmI } = config
  const tmpFile = new File([JSON.stringify(config)], whoAmI)
  const uploadResult = await singleUpload(tmpFile, true)

  const forScrt = {
    contents: uploadResult!.contents,
    path: whoAmI,
    pkey: uploadResult!.pkey,
    skey: uploadResult!.skey
  }

  await store.getters.getJackalContract.create(forScrt)
    .then((resp: any) => console.dir(resp))
    .catch((err: any) => {
      console.error(err)
    })
}

export const getSaveDirData = async (config: any) => {
  const { whoAmI } = config
  const tmpFile = new File([JSON.stringify(config)], whoAmI)
  const uploadResult = await singleUpload(tmpFile, true)

  const forScrt = {
    contents: uploadResult!.contents,
    path: whoAmI,
    pkey: uploadResult!.pkey,
    skey: uploadResult!.skey
  }
  return forScrt
}

export const loadDirContents = async (dirPath: string) => {
  const vk = getViewingKey()
  const contract = store.getters.getJackalContract
  const userAddress = store.getters.getAddress
  const nodeUrl = store.getters.getNodeUrl

  await contract.get_contents(vk, `${userAddress}${dirPath}/`)
    .then(async (res: any) => {
      const json = res.file.contents
      const data = JSON.parse(json)
      const record = {
        ...data,
        name: 'fetchedDirectory'
      }
      await fetchFile(record, nodeUrl)
        .then(async (res) => {
          // @ts-ignore
          const read: any = await fileAsText(res)
          const dirData = JSON.parse(read)

          const dirs = dirData.dirChildren
            .map((item: any) => ({
              name: item.replace(/\/+$/, '').split('/').pop(),
              path: item.replace(userAddress, '')
            })) || []

          const files = dirData.fileChildren
            .map((item: any) => {
              return {
                name: item.name,
                type: item.type,
                size: item.size,
                path: item.path
              }
            }) || []

          store.commit('updateCurrentDir', dirData)
          store.commit('updateCurrentFolders', dirs)
          store.commit('updateCurrentFiles', files)
        })
    })
}

async function convertToEncryptedFile (file: File) {
  const iv = genIv()
  const key = await genKey()
  const read = await readFile(file)
  const chunks = chunky(read.content)
  chunks.unshift((new TextEncoder()).encode(JSON.stringify(read.meta)).buffer)
  const encChunks: ArrayBuffer[] = await Promise.all(chunks.map(chunk => aesCrypt(chunk, iv, key, 'encrypt')))
  return {
    encFile: await assembleEncryptedFile(encChunks, read.meta.name),
    iv,
    key
  }
}

export async function convertToOriginalFile (source: ArrayBuffer, iv: Uint8Array, key: CryptoKey) {
  const decChunks: ArrayBuffer[] = await Promise.all(strip(source).map(chunk => aesCrypt(chunk, iv, key, 'decrypt')))
  const rawMeta = decChunks[0]
  const data = decChunks.slice(1)
  const meta = JSON.parse((new TextDecoder()).decode(rawMeta))
  return new File(data, meta.name, meta)
}

async function assembleEncryptedFile (parts: ArrayBuffer[], name: string): Promise<File> {
  const staged: ArrayBuffer[] = []
  for (let i = 0; i < parts.length; i++) {
    staged.push(
        (new TextEncoder()).encode(parts[i].byteLength.toString().padStart(8, '0')).buffer,
        parts[i]
      )
  }
  return new File(staged, `${await oneWayString(name)}.jkl`, { type: 'text/plain' })
}

export const singleUpload = async (file: any, isDir = false) => {
  const ret = {
    pkey: '',
    skey: '',
    contents: '',
    meta: ''
  }
  const { encFile, iv, key} = await convertToEncryptedFile(file as File)

  // const { meta, eFile } = await encrypt(file, key)
  return await upload(encFile, store.getters.getNodeUrl, {
    address: store.getters.getAddress,
    pkey: ret.pkey,
    skey: ret.skey
  })
    .then(async (resp) => {
      console.dir(resp)
      if (!resp.ok) {
        handleError(resp.statusText, 'Upload Network Error')
        return
      }
      resp.json.iv = iv
      resp.json.key = key
      resp.json.dir = isDir
      ret.contents = JSON.stringify(resp.json)
      ret.meta = ''
      return ret
    })
    .catch(err => {
      handleError(err, 'JACKAL requires adblock to be disabled')
      throw new Error('Disable AdBlocker')
    })
}

export async function recursiveList (baseDir: DirFile, url: string, vk: string, cFunc: any): Promise<string[]> {
  const ret: string[] = [
    baseDir.whoAmI,
    ...baseDir.fileChildren
  ]
  const subDirs = baseDir.dirChildren
  if (subDirs.length) {
    for (let i = 0; i < subDirs.length; i++) {
      const pulled = await cFunc(vk, subDirs[i])
        .then(async (resp: any) => {
          const record = {
            ...JSON.parse(resp.file.contents),
            name: 'targetDirectory'
          }
          return await fetchFile(record, url)
            .then(async (blob) => {
              const read = (blob) ? await fileAsText(blob) : ''
              const workingRecord = JSON.parse(read as string)
              return await recursiveList(workingRecord, url, vk, cFunc)
            })
        })
      ret.push(subDirs[i], ...pulled)
    }
  }
  return [...new Set(ret)].filter(val => val.length >= 0)
}

export async function deleteTarget (targetDir: string, url: string, vk: string, cFunc: any): Promise<string[]> {
  return await cFunc(vk, targetDir)
    .then(async (resp: any) => {
      const record = {
        ...JSON.parse(resp.file.contents),
        name: 'targetDirectory'
      }
      return await fetchFile(record, url)
        .then(async (blob) => {
          const read = (blob) ? await fileAsText(blob) : ''
          const workingRecord = JSON.parse(read as string)
          return await recursiveList(workingRecord, url, vk, cFunc)
        })
    })
}

export const getViewingKey = () => {
  return viewingKeyManager.get(store.getters.getJackalContractAddress)
}

export const handleError = (err: any, msg: string) => {
  console.warn(msg)
  console.error(err)
}

export const testnetConfig: TestnetConfig = {
  chainId: 'pulsar-2',
  chainName: 'Secret | Pulsar-2',
  // rpc: 'http://52.190.249.47:26657',
  // rest: 'https://api.pulsar.griptapejs.com/',
  // Added another enpoint because griptape is very RELIABLE
  rpc: 'https://testnet-rpc.roninventures.io',
  rest: 'https://testnet-api.roninventures.io',
  bip44: {
    coinType: 529
  },
  coinType: 529,
  stakeCurrency: {
    coinDenom: 'SCRT',
    coinMinimalDenom: 'uscrt',
    coinDecimals: 6
  },
  bech32Config: {
    bech32PrefixAccAddr: 'secret',
    bech32PrefixAccPub: 'secretpub',
    bech32PrefixValAddr: 'secretvaloper',
    bech32PrefixValPub: 'secretvaloperpub',
    bech32PrefixConsAddr: 'secretvalcons',
    bech32PrefixConsPub: 'secretvalconspub'
  },
  currencies: [
    {
      coinDenom: 'SCRT',
      coinMinimalDenom: 'uscrt',
      coinDecimals: 6
    }
  ],
  feeCurrencies: [
    {
      coinDenom: 'SCRT',
      coinMinimalDenom: 'uscrt',
      coinDecimals: 6
    }
  ],
  gasPriceStep: {
    low: 0.1,
    average: 0.25,
    high: 0.4
  },
  features: ['secretwasm']
}

// OLD buildDir that requires 2txs
// export const buildDir = async (name: string) => {
//   const whoAmI = (name.startsWith('secret1')) ? name : `${store.getters.getAddress}${name}`
//   const bitz = whoAmI.replace(/\/+$/, '').split('/')
//   bitz.pop()

//   const vk = getViewingKey()
//   const nodeUrl = store.getters.getNodeUrl

//   console.log('===>', bitz)
//   if (bitz.length > 1) {
//     await store.getters.getJackalContract.get_contents(vk, `${bitz.join('/')}/`)
//       .then(async (resp: any) => {
//         const record = {
//           ...JSON.parse(resp.file.contents),
//           name: 'fetchedDirectory'
//         }
//         await fetchFile(record, nodeUrl)
//           .then(async (resp: any) => {
//             const read = await readFile(resp.data, 'text')
//             const tempDir = JSON.parse(read as string)
//             tempDir.dirChildren.push(whoAmI)
//             tempDir.dirChildren = [...new Set(tempDir.dirChildren)]
//             tempDir.dirChildren.sort()
//             await saveDir(tempDir)
//           })
//           .catch(err => handleError(err, 'Get parent dir contents failed'))
//       })
//       .catch((err: any) => handleError(err, 'Find parent dir failed'))
//   }

//   await saveDir({
//     whoAmI,
//     dirChildren: [],
//     fileChildren: []
//   })
// }
