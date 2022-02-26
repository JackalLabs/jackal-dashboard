import { TestnetConfig } from '@/interfaces/ITestnetConfig'
import { UploadCfg } from '@/interfaces/IUploadCfg'
import { FileDetails } from '@/interfaces/IFileDetails'
import { UploadResp } from '@/interfaces/IUploadResp'
import { DownloadedFileBundle } from '@/interfaces/IDownloadedFileBundle'
import { DirFile } from '@/interfaces/IDirFile'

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
export async function readFile (file: File, mode: string): Promise<ArrayBuffer | string | null> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      resolve(reader.result)
    }
    reader.onerror = reject;
    (mode.toLowerCase() === 'buffer') ? reader.readAsArrayBuffer(file) : reader.readAsText(file)
  })
}
export function upload (file: File, url: string, cfg: UploadCfg): Promise<UploadResp> {
  const data = new FormData()
  data.append('upload_file', file)
  data.append('address', cfg.address)
  data.append('pkey', cfg.pkey)
  data.append('skey', cfg.skey)

  return fetch(`${url}/upload`, {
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
export function download (record: FileDetails, url: string): Promise<DownloadedFileBundle> {
  return fetch(`${url}/download?cid=${record.cid}&dataId=${record.dataId}`)
    .then(resp => resp.blob())
    .then(resp => ({
      file: resp,
      name: record.name
    }))
}

export function mkDir (whoAmI: string): DirFile {
  return {
    whoAmI,
    dirChildren: [],
    fileChildren: []
  }
}

export const testnetConfig: TestnetConfig = {
  chainId: 'pulsar-2',
  chainName: 'Secret :: Pulsar-2',
  rpc: 'http://52.190.249.47:26657',
  rest: 'https://api.pulsar.griptapejs.com/',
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
