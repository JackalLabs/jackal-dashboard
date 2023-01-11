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
  TFileOrFFile,
  IStoragePaymentInfo
} from 'jackal.js'

import type IRnsBidItem from '../IRnsBidItem'
import type IRnsForSaleItem from '../IRnsForSaleItem'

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
  usage: IStoragePaymentInfo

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
  addAndOpenFolder (): Promise<void>
  /**
   * Getters
   */
  getPrimaryRns (): string
  getFileParent (): string
  getChildDirs (): string[]
  getJackalBalance (): Promise<string>
  getTotalClaimableRewards (): Promise<string>
  rnsToBech32 (rns: string): Promise<string>
  getLoadingStatus (): boolean
  getSingleBid (): Promise<IRnsBidItem>
  getAllBids (): Promise<string[]>
  getSingleForSaleRnsName (rnsName: string) : Promise<IRnsForSaleItem>
  getAllForSaleRnsNames (): Promise<string[]>
  getAllOwnedRnsNames (): Promise<string[]>
}
