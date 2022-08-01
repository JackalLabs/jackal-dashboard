import { convertToOriginalFile, download } from '@/helpers/util'
// import { decrypt, aesCrypt } from '@/helpers/crypt'

// export async function off (record: any, url: string) {
//   return await download(record, url)
//     .then(async (resp) => {
//       const data = await resp.file.text()
//       const [name, content] = data.split('\n')
//       const decryptName = decryptString(name, record.key)
//       const decryptContent = decrypt(content, record.key)
//
//       // console.log('--- FILE ---')
//       // console.log(decryptName)
//       // console.dir(decryptContent)
//       // console.log('--- ---- ---')
//
//       return {
//         data: decryptContent,
//         name: decryptName
//       }
//     })
//     .catch(err => {
//       console.warn('Decryption failed')
//       console.error(err)
//     })
// }

export async function fetchFile (record: any, url: string) {
  return await download(record, url)
    .then(async (resp) => {
      return convertToOriginalFile(resp, record.iv, record.key)
    })
}
