import type { IFileUploadHandler } from '@jackallabs/jackal.js'

export default interface IUploadQueue {
  [key: string]: IFileUploadHandler
}
