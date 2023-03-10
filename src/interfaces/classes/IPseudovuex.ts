import type {
  IAbciHandler,
  IFileIo,
  IFileMeta,
  IFolderHandler,
  IGovHandler,
  IOracleHandler,
  IRnsHandler,
  IStorageHandler,
  IWalletHandler,
  IStoragePaymentInfo,
  IPayData
} from 'jackal.js'

import type { IRnsBidHashMap, IRnsExpandedForSaleHashMap, IRnsOwnedHashMap } from 'jackal.js/dist/interfaces'
import type IRnsBidItem from '@/interfaces/IRnsBidItem'
import type IRnsForSaleItem from '@/interfaces/IRnsForSaleItem'
import type IUploadQueue from '@/interfaces/IUploadQueue'

export default interface IPseudovuex {
  readonly globalWallet: IWalletHandler
  readonly globalFileIo: IFileIo
  readonly globalOracle: IOracleHandler
  readonly globalRns: IRnsHandler
  readonly globalStorage: IStorageHandler
  readonly globalGov: IGovHandler
  readonly globalAbci: IAbciHandler
  currDir?: IFolderHandler
  uploadQueue: IUploadQueue
  downloads: {[key: string]: HTMLAnchorElement}
  usage: IStoragePaymentInfo
  darkMode: boolean
  storageBillsAnnually: boolean

  /**
   * Setters
   */
  setCurrentFolder (dirPath: string, dest: string): Promise<void>
  setUsage(): Promise<void>
  setStorageBilling (annual: boolean): void
  purchaseStorage (duration: number, bytes: number): Promise<boolean>
  setPrimaryRns (newPrimary?: string): void
  setCurrDir (newDir: any): void
  addToQueue (toAdd: IUploadQueue): void
  removeFromQueue (toRemove: string): void
  resetQueue (): void
  addQueueToExistingChildren (): void
  addAndOpenFolder (follow: boolean): Promise<void>
  setDarkMode (toggle: boolean): void

  /**
   * Getters
   */
  getPrimaryRns (): string
  getFileParent (): string
  getChildDirs (): string[]
  getJackalBalance (): Promise<string>
  getTotalClaimableRewards (): Promise<string>
  rnsToBech32 (rns: string): Promise<string>
  getStorageBilling (): boolean
  getCurrentStorageLevel (): Promise<IPayData>
  getSingleBid (index: string): Promise<IRnsBidItem>
  getAllBids (): Promise<IRnsBidHashMap>
  getSingleForSaleRnsName (rnsName: string) : Promise<IRnsForSaleItem>
  getAllForSaleRnsNames (): Promise<IRnsExpandedForSaleHashMap>
  getAllOwnedRnsNames (): Promise<IRnsOwnedHashMap>
}
