import { convertToOriginalFile, download } from '@/helpers/util'

export async function fetchFile (record: any, url: string) {
  return await download(record, url)
    .then(async (resp) => {
      console.dir(record)
      console.dir((new TextDecoder()).decode(resp))
      return convertToOriginalFile(resp, record.iv, record.key)
    })
}
