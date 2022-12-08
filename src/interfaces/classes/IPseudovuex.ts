import type {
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

import type IUsage from '@/interfaces/IUsage'

export default interface IPseudovuex {
  readonly globalWallet: IWalletHandler
  readonly globalFileIo: IFileIo
  readonly globalRns: IRnsHandler
  readonly globalStorage: IStorageHandler
  readonly globalGov: IGovHandler
  currDir?: IFolderHandler
  uploadQueue: TFileOrFFile[]
  loadingStatus: boolean
  downloads: {[key: string]: HTMLAnchorElement}
  usage: IUsage

  /**
   * Setters
   */
  setCurrentFolder (dirPath: string, dest: string): Promise<void>
  setUsage(): Promise<void>
  purchaseStorage (duration: number, bytes: number): Promise<boolean>
  setPrimaryRns (newPrimary: any): void
  setCurrDir (newDir: any): void
  addToQueue (toAdd: TFileOrFFile[]): void
  removeFromQueue (toRemove: string): void
  resetQueue (): void
  updateLoadingStatus (toSet: boolean): void
  addChildFiles (children: IFileMeta[]): void
  addAndOpenFolder (folderName: string): Promise<void>
  /**
   * Getters
   */
  getPrimaryRns (): string
  getFileParent (): string
  getJackalBalance (): Promise<string>
  getTotalClaimableRewards (): Promise<string>
  rnsToBech32 (rns: string): Promise<string>
  getLoadingStatus (): boolean
  getAllOwnedRnsNames (): Promise<string[]>
}
