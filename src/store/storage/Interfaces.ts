import { IFolderFileHandler, IFileMeta, TFileOrFFile, IFileHandler } from 'jackal.js'

export interface StorageState {
  currentDir: IFolderFileHandler | null,
  uploadQueue: IFileHandler[]
  activeFiles: IFileHandler[]
}

export interface StorageGetters {
  getWhoAmI(state: StorageState): string;
  getChildFolders(state: StorageState): string[];
  getFileNames(state: StorageState): string[];
  getFileDetails(state: StorageState, name: string): IFileMeta;
  getUploadQueue(state: StorageState): IFileHandler[];
  extractFolder(state: StorageState): IFolderFileHandler;
}
