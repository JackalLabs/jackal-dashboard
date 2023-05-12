import { Buffer } from 'buffer'
import type {
  IAbciHandler,
  IFileIo,
  IFolderHandler,
  IGovHandler,
  IOracleHandler,
  IPayData,
  IRnsHandler,
  IStorageHandler,
  IStoragePaymentInfo,
  IWalletConfig,
  IWalletHandler
} from 'jackal.js'
import {
  AbciHandler,
  FileIo,
  GovHandler,
  OracleHandler,
  RnsHandler,
  StorageHandler,
  WalletHandler
} from 'jackal.js'
import type {
  IRnsBidHashMap,
  IRnsExpandedForSaleHashMap,
  IRnsOwnedHashMap,
  IStakingValidatorStakedMap
} from 'jackal.js/dist/interfaces'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type ICoin from '@/interfaces/ICoin'
import type IRnsBidItem from '@/interfaces/IRnsBidItem'
import type IRnsForSaleItem from '@/interfaces/IRnsForSaleItem'
import type IUploadQueue from '@/interfaces/IUploadQueue'

import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import { providerVersions } from '@/helpers/globals'
import { readLocalStorage } from '@/helpers/util'

window.Buffer = Buffer

/* eslint prefer-const: 0 */
export let activeStore: IPseudovuex | null = null

export function getStore(): Promise<IPseudovuex> {
  return new Promise((resolve, reject) => {
    try {
      while (activeStore == null) {}
      resolve(activeStore)
    } catch (err) {
      reject(err)
    }
  })
  // return activeStore
}

export function setStore(store: IPseudovuex) {
  activeStore = store
}

export default class PStore implements IPseudovuex {
  readonly globalWallet: IWalletHandler
  readonly globalFileIo: IFileIo
  readonly globalOracle: IOracleHandler
  readonly globalRns: IRnsHandler
  readonly globalStorage: IStorageHandler
  readonly globalGov: IGovHandler
  readonly globalAbci: IAbciHandler
  currDir?: IFolderHandler
  uploadQueue: IUploadQueue
  usage: IStoragePaymentInfo
  darkMode: boolean
  storageBillsAnnually: boolean
  validators: {
    allDelegator: IStakingValidatorStakedMap
    allActive: IStakingValidatorStakedMap
    allInactive: IStakingValidatorStakedMap
    rewards: { [key: string]: number }
  }
  private primaryRns: string
  private downloads: { [key: string]: File }

  private constructor(
    w: IWalletHandler,
    f: IFileIo,
    o: IOracleHandler,
    r: IRnsHandler,
    s: IStorageHandler,
    g: IGovHandler,
    a: IAbciHandler
  ) {
    this.globalWallet = w
    this.globalFileIo = f
    this.globalOracle = o
    this.globalRns = r
    this.globalStorage = s
    this.globalGov = g
    this.globalAbci = a
    this.primaryRns = ''
    this.uploadQueue = {}
    this.downloads = {}
    this.usage = { spaceAvailable: 0, spaceUsed: 0, address: '' }
    this.darkMode = !(readLocalStorage('lightMode') === 'true')
    this.storageBillsAnnually = false
    this.validators = {
      allDelegator: {},
      allActive: {},
      allInactive: {},
      rewards: {}
    }
  }

  static async initStore(walletConfig: IWalletConfig) {
    const wallet = await WalletHandler.trackWallet(walletConfig).catch(
      (err) => {
        throw err
      }
    )
    const gF = await FileIo.trackIo(wallet, providerVersions)
    const gO = await OracleHandler.trackOracle(wallet)
    const gR = await RnsHandler.trackRns(wallet)
    const gS = await StorageHandler.trackStorage(wallet)
    const gG = await GovHandler.trackGov(wallet)
    const gA = await AbciHandler.trackAbci(wallet)
    return new PStore(wallet, gF, gO, gR, gS, gG, gA)
  }

  /**
   * Setters
   */
  async setCurrentFolder(dirPath: string, dest: string): Promise<void> {
    console.log('dirPath')
    console.dir(dirPath)
    console.log('dest')
    console.dir(dest)
    const target = `${dirPath}/${dest}`
    if (await this.globalFileIo.checkFolderIsFileTree(target)) {
      // do nothing
    } else {
      await this.globalFileIo.convertFolderType(target)
    }
    this.currDir = await this.globalFileIo.downloadFolder(target)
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

  /**
   * Getters
   */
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
      maximumFractionDigits: 3
    })
  }

  async rnsToBech32(rns: string): Promise<string> {
    return (await this.globalRns.findMatchingAddress(rns)) || ''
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

  async getAllOwnedRnsNames(): Promise<IRnsOwnedHashMap> {
    return await this.globalRns.findExistingNames()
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
