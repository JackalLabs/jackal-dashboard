import {
  IFileDownloadHandler,
  IFileIo,
  IFileMeta,
  IFileUploadHandler,
  IFolderHandler,
  IRnsHandler,
  IWalletHandler,
  TFileOrFFile
} from 'jackal.js'

export default interface IPseudovuex {
  readonly globalWallet: IWalletHandler
  readonly globalFileIo: IFileIo
  readonly globalRns: IRnsHandler
  currDir?: IFolderHandler
  primaryRns?: string
  uploadQueue: TFileOrFFile[]
  loadingStatus: boolean
  downloads: {[key: string]: HTMLAnchorElement}

  /**
   * Setters
   */
  setCurrentFolder (dirPath: string, dest: string): Promise<void>
  setPrimaryRns (newPrimary: any): void
  setCurrDir (newDir: any): void
  addToQueue (toAdd: IFileUploadHandler[]): void
  removeFromQueue (toRemove: string): void
  resetQueue (): void
  addChildFiles (children: IFileMeta[]): void

  /**
   * Getters
   */
  getFileParent (): string
  getJackalBalance (): Promise<number>
}
