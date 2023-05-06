import type { IFileUploadHandler } from 'jackal.js'

export default interface IUploadQueue {
  [key: string]: IFileUploadHandler
}
