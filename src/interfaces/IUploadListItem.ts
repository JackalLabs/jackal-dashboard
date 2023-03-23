import type { TFileOrFFile } from 'jackal.js'

export default interface IUploadListItem {
  data: null,
  exists: boolean,
  handler: TFileOrFFile,
  uploadable: File
}
