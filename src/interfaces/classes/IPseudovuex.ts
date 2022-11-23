import {
  IFileDownloadHandler,
  IFileIo,
  IFileMeta,
  IFileUploadHandler,
  IFolderHandler,
  IGovHandler,
  IRnsHandler,
  IStorageHandler,
  IWalletHandler,
  TFileOrFFile
} from 'jackal.js'

import { IUsage } from '@/interfaces/IUsage'

export default interface IPseudovuex {
  readonly globalWallet: IWalletHandler
  readonly globalFileIo: IFileIo
  readonly globalRns: IRnsHandler
  readonly globalStorage: IStorageHandler
  readonly globalGov: IGovHandler
  currDir?: IFolderHandler
  primaryRns?: string
  uploadQueue: TFileOrFFile[]
  loadingStatus: boolean
  downloads: {[key: string]: HTMLAnchorElement}
  usage: IUsage | null

  /**
   * Setters
   */
  setCurrentFolder (dirPath: string, dest: string): Promise<void>
  setPrimaryRns (newPrimary: any): void
  setCurrDir (newDir: any): void
  addToQueue (toAdd: IFileUploadHandler[]): void
  removeFromQueue (toRemove: string): void
  resetQueue (): void
  updateLoadingStatus (toSet: boolean): void
  addChildFiles (children: IFileMeta[]): void
  addAndOpenFolder (folderName: string): Promise<void>
  setUsage(usage: IUsage): void
  /**
   * Getters
   */
  getFileParent (): string
  getJackalBalance (): Promise<string>
  rnsToBech32 (rns: string): Promise<string>
  getLoadingStatus (): boolean
}
