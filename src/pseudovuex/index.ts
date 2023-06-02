import { Buffer } from 'buffer'
import type {
  IAbciHandler,
  IFileIo,
  IFolderHandler,
  IGovHandler, INotificationHandler,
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
} from 'jackal.js'
import { getAverageBlockTime, WalletHandler } from 'jackal.js'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type ICoin from '@/interfaces/ICoin'
import type IRnsBidItem from '@/interfaces/IRnsBidItem'
import type IRnsForSaleItem from '@/interfaces/IRnsForSaleItem'
import type IUploadQueue from '@/interfaces/IUploadQueue'

import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import { providerVersions } from '@/helpers/globals'
import { readLocalStorage, writeLocalStorage } from '@/helpers/util'
import config from '@/config'

window.Buffer = Buffer

/* eslint prefer-const: 0 */
export let activeStore: IPseudovuex | null = null
const deployMode: string = import.meta.env.MODE

export function getStore(): Promise<IPseudovuex> {
  return new Promise((resolve, reject) => {
    try {
      while (activeStore == null) {
        /** continue */
      }
      resolve(activeStore)
    } catch (err) {
      reject(err)
    }
  })
  // return activeStore
}

export function setStore(store: IPseudovuex) {
  // activeStore = reactive(store)
  activeStore = store
}

export default class PStore implements IPseudovuex {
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
  validators: {
    allDelegator: IStakingValidatorStakedMap
    allActive: IStakingValidatorStakedMap
    allInactive: IStakingValidatorStakedMap
    rewards: { [key: string]: number }
  }
  readonly blockDuration: number
  private primaryRns: string
  private readonly downloads: { [key: string]: File }

  private constructor(
    w: IWalletHandler,
    f: IFileIo | null,
    n: INotificationHandler,
    o: IOracleHandler,
    r: IRnsHandler,
    s: IStorageHandler,
    g: IGovHandler,
    a: IAbciHandler,
    selectedWallet: string,
    blockDuration: number
  ) {
    this.globalWallet = w
    this.globalFileIo = f
    this.globalNotification = n
    this.globalOracle = o
    this.globalRns = r
    this.globalStorage = s
    this.globalGov = g
    this.globalAbci = a
    this.primaryRns = ''
    this.currDir = null
    this.uploadQueue = {}
    this.downloads = {}
    this.usage = { spaceAvailable: 0, spaceUsed: 0, address: '' }
    this.darkMode = !(readLocalStorage('lightMode')?.toLowerCase() === 'true')
    this.storageBillsAnnually = false
    this.selectedWallet = selectedWallet
    this.validators = {
      allDelegator: {},
      allActive: {},
      allInactive: {},
      rewards: {}
    }
    this.blockDuration = blockDuration
  }

  static async initStore() {
    console.log('deployMode')
    console.log(deployMode)
    const selectedWallet = readLocalStorage('selectedWallet') || ''
    let wallet: IWalletHandler
    if (!selectedWallet) {
      wallet = await WalletHandler.trackQueryWallet(
        config[deployMode].queryAddr
      )
    } else {
      wallet = await WalletHandler.trackWallet({
        selectedWallet,
        ...config[deployMode]
      }).catch((err) => {
        throw err
      })
    }

    const gF = await wallet.makeFileIoHandler(providerVersions)
    const gN = await wallet.makeNotificationHandler()
    const gO = await wallet.makeOracleHandler()
    const gR = await wallet.makeRnsHandler()
    const gS = await wallet.makeStorageHandler()
    const gG = await wallet.makeGovHandler()
    const gA = await wallet.makeAbciHandler()

    const blockDuration = await getAverageBlockTime(
      config[deployMode].txAddr,
      20
    )
    return new PStore(
      wallet,
      gF,
      gN,
      gO,
      gR,
      gS,
      gG,
      gA,
      selectedWallet,
      blockDuration
    )
  }

  /**
   * Setters
   */
  async setSelectedWallet(selection: string | null): Promise<void> {
    if (!selection) {
      this.globalWallet.voidFullWallet()
      this.currDir = null
      writeLocalStorage('selectedWallet', '')
      this.selectedWallet = ''
    } else {
      await this.globalWallet.convertToFullWallet({
        selectedWallet: selection,
        ...config[deployMode]
      })
      this.globalFileIo = await this.globalWallet.makeFileIoHandler(
        providerVersions
      )
      writeLocalStorage('selectedWallet', selection)
      this.selectedWallet = selection
    }
  }

  async setCurrentFolder(dirPath: string, dest: string): Promise<void> {
    if (!this.globalFileIo) {
      throw new Error('Wallet must be connected first!')
    }
    console.log('dirPath')
    console.dir(dirPath)
    console.log('dest')
    console.dir(dest)
    const target = `${dirPath}/${dest}`
    const possibleFolder = await this.globalFileIo.checkFolderIsFileTree(target)
    if (possibleFolder) {
      console.log('possibleFolder')
      console.dir(possibleFolder)
      this.currDir = possibleFolder
    } else {
      this.currDir = await this.globalFileIo.convertFolderType(target)
    }
  }

  async setUsage(): Promise<void> {
    const result = await this.globalStorage.getStoragePaymentInfo(
      this.globalWallet.getJackalAddress()
    )
    this.usage = result || { spaceAvailable: 0, spaceUsed: 0, address: '' }
  }

  setStorageBilling(annual: boolean): void {
    this.storageBillsAnnually = annual
  }

  async purchaseStorage(duration: number, tBytes: number): Promise<boolean> {
    const myAddress = this.globalWallet.getJackalAddress()
    const payData = await this.globalStorage.getPayData(myAddress)
    console.info('purchaseStorage() payData')
    console.dir(payData)
    console.log(this.globalWallet.getSigner())
    let respCode = -1
    let respErr = ''
    if (payData.timeRemaining > 0) {
      const upgradeResp = await this.globalStorage
        .upgradeStorage(myAddress, duration, tBytes)
        .catch((err) => {
          throw err
        })
      console.info('purchaseStorage() upgradeResp')
      console.dir(upgradeResp)
      respCode = upgradeResp.code
      respErr = upgradeResp.rawLog || ''
    } else {
      const buyResp = await this.globalStorage
        .buyStorage(myAddress, duration, tBytes)
        .catch((err) => {
          throw err
        })
      console.info('purchaseStorage() buyResp')
      console.error(buyResp)
      respCode = buyResp.code
      respErr = buyResp.rawLog || ''
    }
    switch (respCode) {
      case 0:
        triggerAlertsEvent('Storage Successfully Purchased', false)
        return true
      case 5:
        triggerAlertsEvent('Insufficient Funds', true)
        return false
      default:
        triggerAlertsEvent(
          `Unexpected Error\nCode - ${respCode}\n${respErr}`,
          true
        )
        return false
    }
  }

  cacheCompletedDownload(file: File): void {
    this.downloads[file.name] = file
  }

  setPrimaryRns(newPrimary?: string): void {
    this.primaryRns = newPrimary || this.globalWallet.getJackalAddress()
  }

  setCurrDir(newDir: any): void {
    this.currDir = newDir
  }

  addToQueue(toAdd: IUploadQueue): void {
    console.dir(toAdd)
    this.uploadQueue = { ...this.uploadQueue, ...toAdd }
  }

  removeFromQueue(toRemove: string): void {
    delete this.uploadQueue[toRemove]
  }

  resetQueue(): void {
    this.uploadQueue = {}
  }

  async addAndOpenFolder(follow: boolean): Promise<void> {
    if (!this.globalFileIo) {
      throw new Error('Wallet must be connected first!')
    }
    if (!this.currDir) {
      throw new Error('No currDir')
    }
    const name = (prompt('Enter New Folder Name') as string) || ''
    if (!name) {
      console.warn('Folder Creation Cancelled')
      return
    }
    triggerLoadingEvent('Creating Folder')
    await this.globalFileIo.createFolders(this.currDir, [name]).catch((err) => {
      console.warn(err)
      alert(err)
      triggerLoadingEvent()
    })
    if (follow) {
      const freshPath = `${this.currDir.getMyPath()}/${name}`
      const newDir = await this.globalFileIo.downloadFolder(freshPath)
      this.currDir = newDir
    }
    triggerLoadingEvent()
  }

  setDarkMode(toggle: boolean): void {
    this.darkMode = toggle
  }

  async refreshMyStakingRewards(): Promise<void> {
    const myValidators = { ...this.validators.allDelegator }
    console.log(myValidators)

    const data = await Promise.all(
      Object.keys(myValidators).map(
        async (addr) => await this.globalGov.getCondensedRewards(addr)
      )
    )
    const acc: { [key: string]: number } = {}
    const names: string[] = Object.keys(myValidators)
    console.log(data)
    console.log(names)
    for (let i = 0; i < names.length; i++) {
      acc[names[i]] = data[i]
    }
    this.validators.rewards = { ...acc }
  }

  async refreshDelegatorValidators(): Promise<void> {
    const myValidators = await this.globalGov.getStakedValidatorDetailsMap()
    this.validators.allDelegator = myValidators
    await this.refreshMyStakingRewards()
  }

  async refreshActiveValidators(): Promise<void> {
    this.validators.allActive =
      await this.globalGov.getMergedValidatorDetailsStakedMap('BONDED')
  }

  async refreshInactiveValidators(): Promise<void> {
    this.validators.allInactive =
      await this.globalGov.getInactiveMergedValidatorDetailsStakedMap()
  }

  async refreshPublicActiveValidators(): Promise<void> {
    this.validators.allActive =
      await this.globalGov.getPublicMergedValidatorDetailsMap('BONDED')
  }

  async refreshPublicInactiveValidators(): Promise<void> {
    this.validators.allInactive =
      await this.globalGov.getPublicInactiveMergedValidatorDetailsStakedMap()
  }

  /**
   * Getters
   */
  getBlockDuration(): number {
    return this.blockDuration
  }

  getPrimaryRns(): string {
    return this.primaryRns
  }

  getFileParent(): string {
    if (!this.currDir) {
      throw new Error('No currDir')
    }
    return this.currDir.getMyPath()
  }

  getChildDirs(): string[] {
    if (!this.currDir) {
      throw new Error('No currDir')
    }
    return this.currDir.getChildDirs() || []
  }

  getCompletedDownload(name: string): File | null {
    return this.downloads[name] || null
  }

  async getTotalStaked(): Promise<number> {
    if (this.globalWallet.traits) {
      return await this.globalGov.getTotalStaked()
    } else {
      return 0
    }
  }

  async getJklPrice(): Promise<number> {
    return await this.globalOracle
      .getFeed('jklprice')
      .then((resp) => {
        return Number(JSON.parse(resp.data).price)
      })
      .catch((err) => {
        throw err
      })
  }

  async getStoragePrice(space: number, duration: number): Promise<number> {
    return await this.globalStorage
      .getStorageJklPrice(space, duration)
      .catch((err) => {
        throw err
      })
  }

  async getJackalBalance(): Promise<string> {
    const res: ICoin = await this.globalWallet.getJackalBalance()
    return (Number(res.amount) / 1000000).toLocaleString(undefined, {
      maximumFractionDigits: 2
    })
  }

  async rnsToBech32(rns: string): Promise<string> {
    return (await this.globalRns.findMatchingAddress(rns)) || ''
  }

  async notificationEnabled(): Promise<boolean> {
    return await this.globalNotification.checkNotificationInit(this.globalWallet.getJackalAddress())
  }

  getStorageBilling(): boolean {
    return this.storageBillsAnnually
  }

  async getCurrentStorageLevel(): Promise<IPayData> {
    return await this.globalStorage.getPayData(
      this.globalWallet.getJackalAddress()
    )
  }

  async getSingleBid(index: string): Promise<IRnsBidItem> {
    return (await this.globalRns.findSingleBid(index)) || ''
  }

  async getAllBids(): Promise<IRnsBidHashMap> {
    return await this.globalRns.findAllBids()
  }

  async getSingleForSaleRnsName(rnsName: string): Promise<IRnsForSaleItem> {
    return (await this.globalRns.findSingleForSaleName(rnsName)) || ''
  }

  async getAllForSaleRnsNames(): Promise<IRnsExpandedForSaleHashMap> {
    return await this.globalRns.findExpandedForSaleNames()
  }

  async getBasicForSaleRnsNames(): Promise<IRnsExpandedForSaleHashMap> {
    return await this.globalRns.findAllForSaleNames()
  }

  async getAllOwnedRnsNames(): Promise<IRnsOwnedHashMap> {
    return await this.globalRns.findMyExistingNames()
  }

  getOneValidatorReward(address: string): number {
    return this.validators.rewards[address]
  }

  getAllMyRewards(): { [key: string]: number } {
    return this.validators.rewards
  }

  getDelegatorValidators(): IStakingValidatorStakedMap {
    return this.validators.allDelegator
  }

  getActiveValidators(): IStakingValidatorStakedMap {
    return this.validators.allActive
  }

  getInactiveValidators(): IStakingValidatorStakedMap {
    return this.validators.allInactive
  }

  getAllValidators(): IStakingValidatorStakedMap {
    return {
      ...this.validators.allActive,
      ...this.validators.allInactive
    }
  }
}
