import CryptoJS from 'crypto-js'

import { FileBundle } from '@/interfaces/IFileBundle'

import { readFile } from '@/helpers/util'

function convertArrayForDecrypt (sourceArray: CryptoJS.lib.WordArray): Uint8Array {
  if (!sourceArray.words) {
    console.error('Incompatible Array Conversion!')
    return new Uint8Array(0)
  } else {
    const wordsLength = sourceArray.words.length
    const u8Array = new Uint8Array(wordsLength << 2)
    let offset = 0
    for (let i = 0; i < wordsLength; i++) {
      const word = sourceArray.words[i]
      u8Array[offset++] = word >> 24
      u8Array[offset++] = (word >> 16) & 0xff
      u8Array[offset++] = (word >> 8) & 0xff
      u8Array[offset++] = word & 0xff
    }
    return u8Array.slice(0, (offset - u8Array[offset - 1]))
  }
}

export function aescrypt () {

}

export function encrypt (file: File, aesKey: string): Promise<FileBundle> {
  const encryptedName = CryptoJS.AES.encrypt(file.name, aesKey).toString()
  return readFile(file, 'buffer')
    .then((contents: ArrayBuffer | string | null): ArrayBuffer => contents as ArrayBuffer)
    .then((contents: ArrayBuffer): Blob => {
      console.dir(contents)
      return new Blob([
        encryptedName,
        '\n',
        CryptoJS.AES.encrypt(CryptoJS.lib.WordArray.create(contents as unknown as number[]), aesKey).toString()
      ], { endings: 'native' })
    })
    .then((contents: Blob) => ({
      meta: file.name,
      eFile: new File([contents], `${prettyName(encryptedName.toString())}.jkl`, { type: 'text/plain' })
    }))
    // .catch(err => this.handleError(err, 'Encrypt file read failed'))
}

export function decryptString (encStr: string, key: string) {
  const decrypted = CryptoJS.AES.decrypt(encStr, key)
  return decrypted.toString(CryptoJS.enc.Utf8)
}

export function decrypt (contents: string, key: string) {
  return new Blob([
    convertArrayForDecrypt(CryptoJS.AES.decrypt(contents, key))
  ])
}

function prettyName (longName: string): string {
  return encodeURIComponent(longName.replaceAll(/%|\./g, '').substring(0, Math.min(30, longName.length)))
}
