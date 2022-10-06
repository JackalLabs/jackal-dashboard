import { IFolderHandler, IFileMeta, IFileUploadHandler, IFileDownloadHandler } from 'jackal.js'

export interface StorageState {
  currentDir: IFolderHandler,
  uploadQueue: IFileUploadHandler[]
  activeFiles: IFileDownloadHandler[]
}

export interface StorageGetters {
  getWhoAmI(state: StorageState): string;
  getChildFolders(state: StorageState): string[];
  getFileNames(state: StorageState): string[];
  getFileDetails(state: StorageState, name: string): IFileMeta;
  getUploadQueue(state: StorageState): IFileUploadHandler[];
  extractFolder(state: StorageState): IFolderHandler;
}
