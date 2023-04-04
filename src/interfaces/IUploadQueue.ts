import type { TFileOrFFile } from 'jackal.js'

export default interface IUploadQueue {
  [key: string]: TFileOrFFile
}
