import type {
  IAbciHandler,
  IFileIo,
  IFolderHandler,
  IGovHandler,
  INotificationHandler,
  IOracleHandler,
  IPayData,
  IRnsBidHashMap,
  IRnsExpandedForSaleHashMap,
  IRnsHandler,
  IRnsOwnedHashMap,
  IStakingValidatorStakedMap,
  IStorageHandler,
  IStoragePaymentInfo,
  IWalletHandler
} from '@jackallabs/jackal.js'
import type IRnsBidItem from '@/interfaces/IRnsBidItem'
import type IRnsForSaleItem from '@/interfaces/IRnsForSaleItem'
import type IUploadQueue from '@/interfaces/IUploadQueue'

export default interface IPseudovuex {
  readonly globalWallet: IWalletHandler
  globalFileIo: IFileIo | null
  readonly globalNotification: INotificationHandler
  readonly globalOracle: IOracleHandler
  readonly globalRns: IRnsHandler
  readonly globalStorage: IStorageHandler
  readonly globalGov: IGovHandler
  readonly globalAbci: IAbciHandler
  currDir: IFolderHandler | null
  uploadQueue: IUploadQueue
  usage: IStoragePaymentInfo
  darkMode: boolean
  storageBillsAnnually: boolean
  selectedWallet: string

  /**
   * Setters
   */
  setSelectedWallet(selection: string | null): Promise<void>

  setCurrentFolder(dirPath: string, dest: string): Promise<void>

  setUsage(): Promise<void>

  setStorageBilling(annual: boolean): void

  purchaseStorage(duration: number, bytes: number): Promise<boolean>

  cacheCompletedDownload(file: File): void

  setPrimaryRns(newPrimary?: string): void

  setCurrDir(newDir: any): void

  addToQueue(toAdd: IUploadQueue): void

  removeFromQueue(toRemove: string): void

  resetQueue(): void

  addAndOpenFolder(follow: boolean): Promise<void>

  setDarkMode(toggle: boolean): void

  refreshMyStakingRewards(): Promise<void>

  refreshDelegatorValidators(): Promise<void>

  refreshActiveValidators(): Promise<void>

  refreshInactiveValidators(): Promise<void>

  refreshPublicActiveValidators(): Promise<void>

  refreshPublicInactiveValidators(): Promise<void>

  /**
   * Getters
   */
  getBlockDuration(): number

  getPrimaryRns(): string

  getFileParent(): string

  getChildDirs(): string[]

  getCompletedDownload(name: string): File | null

  getTotalStaked(): Promise<number>

  getJackalBalance(): Promise<string>

  getCondensedJackalBalance(): Promise<string>

  rnsToBech32(rns: string): Promise<string>

  getJklPrice(): Promise<number>

  notificationEnabled(): Promise<boolean>

  getStorageBilling(): boolean

  getCurrentStorageLevel(): Promise<IPayData>

  getSingleBid(index: string): Promise<IRnsBidItem>

  getAllBids(): Promise<IRnsBidHashMap>

  getSingleForSaleRnsName(rnsName: string): Promise<IRnsForSaleItem>

  getAllForSaleRnsNames(): Promise<IRnsExpandedForSaleHashMap>

  getBasicForSaleRnsNames(): Promise<IRnsExpandedForSaleHashMap>

  getAllOwnedRnsNames(): Promise<IRnsOwnedHashMap>

  getStoragePrice(space: number, duration: number): Promise<number>

  getOneValidatorReward(address: string): number

  getAllMyRewards(): { [key: string]: number }

  getDelegatorValidators(): IStakingValidatorStakedMap

  getActiveValidators(): IStakingValidatorStakedMap

  getInactiveValidators(): IStakingValidatorStakedMap

  getAllValidators(): IStakingValidatorStakedMap
}
