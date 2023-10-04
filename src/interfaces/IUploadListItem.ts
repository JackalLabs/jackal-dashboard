import type { TFileOrFFile } from '@jackallabs/jackal.js'

export default interface IUploadListItem {
  data: null
  exists: boolean
  handler: TFileOrFFile
  uploadable: File
}
