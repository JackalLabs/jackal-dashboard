// function convertArrayForDecrypt (sourceArray: CryptoJS.lib.WordArray): Uint8Array {
//   if (!sourceArray.words) {
//     console.error('Incompatible Array Conversion!')
//     return new Uint8Array(0)
//   } else {
//     const wordsLength = sourceArray.words.length
//     const u8Array = new Uint8Array(wordsLength << 2)
//     let offset = 0
//     for (let i = 0; i < wordsLength; i++) {
//       const word = sourceArray.words[i]
//       u8Array[offset++] = word >> 24
//       u8Array[offset++] = (word >> 16) & 0xff
//       u8Array[offset++] = (word >> 8) & 0xff
//       u8Array[offset++] = word & 0xff
//     }
//     return u8Array.slice(0, (offset - u8Array[offset - 1]))
//   }
// }

// export function encrypt (file: File, aesKey: string): Promise<FileBundle> {
//   const encryptedName = CryptoJS.AES.encrypt(file.name, aesKey).toString()
//   return readFile(file, 'buffer')
//     .then((contents: ArrayBuffer | string | null): ArrayBuffer => contents as ArrayBuffer)
//     .then((contents: ArrayBuffer): Blob => {
//       console.dir(contents)
//       return new Blob([
//         encryptedName,
//         '\n',
//         CryptoJS.AES.encrypt(CryptoJS.lib.WordArray.create(contents as unknown as number[]), aesKey).toString()
//       ], { endings: 'native' })
//     })
//     .then((contents: Blob) => ({
//       meta: file.name,
//       eFile: new File([contents], `${prettyName(encryptedName.toString())}.jkl`, { type: 'text/plain' })
//     }))
//     // .catch(err => this.handleError(err, 'Encrypt file read failed'))
// }
//
// export function decryptString (encStr: string, key: string) {
//   const decrypted = CryptoJS.AES.decrypt(encStr, key)
//   return decrypted.toString(CryptoJS.enc.Utf8)
// }
//
// export function decrypt (contents: string, key: string) {
//   return new Blob([
//     convertArrayForDecrypt(CryptoJS.AES.decrypt(contents, key))
//   ])
// }
//
// function prettyName (longName: string): string {
//   return encodeURIComponent(longName.replaceAll(/%|\./g, '').substring(0, Math.min(30, longName.length)))
// }

// import { randomCaseString } from 'make-random'

// const keyAlgo = {
//   name: 'AES-GCM',
//   length: 256
// }
//
// export function genIv (length = 16): Uint8Array {
//   return crypto.getRandomValues(new Uint8Array(length))
// }
//
// export function genKey (): Promise<CryptoKey> {
//   return crypto.subtle.generateKey(keyAlgo, true, ['encrypt', 'decrypt'])
// }
//
// export async function exportJackalKey (key: CryptoKey): Promise<Uint8Array> {
//   return new Uint8Array(await crypto.subtle.exportKey('raw', key))
// }
// export async function importJackalKey (rawExport: Uint8Array): Promise<CryptoKey> {
//   const test = Uint8Array.from(Object.values(rawExport))
//   // const buf = rawExport.buffer.slice(rawExport.byteOffset, rawExport.byteLength + rawExport.byteOffset)
//   return crypto.subtle.importKey('raw', test, 'AES-GCM', true, ['encrypt', 'decrypt'])
// }
//
// export async function aesCrypt (data: ArrayBuffer, iv: Uint8Array, key: CryptoKey, mode?: string): Promise<ArrayBuffer> {
//   const algo = {
//     name: 'AES-GCM',
//     iv
//   }
//   if (data.byteLength < 1) {
//     return new ArrayBuffer(0)
//   } else if (mode?.toLowerCase() === 'encrypt') {
//     return await crypto.subtle.encrypt(algo, key, data)
//       .catch(err => {
//         throw new Error(err)
//       })
//   } else {
//     return await crypto.subtle.decrypt(algo, key, data)
//       .catch(err => {
//         throw new Error(err)
//       })
//   }
// }
//
// export async function buildEncrypted (fileData: ArrayBuffer, iv: Uint8Array, key: CryptoKey): Promise<ArrayBuffer> {
//   return aesCrypt(new Uint8Array(fileData), iv, key, 'encrypt')
// }
// // export async function buildDecrypted () {
//
// // }
//
// export async function oneWayString (toHash: string): Promise<string> {
//   return crypto.subtle.digest('sha-256', (new TextEncoder()).encode(toHash).buffer)
//     .then(buf => (new TextDecoder()).decode(new Uint8Array(buf)))
// }
