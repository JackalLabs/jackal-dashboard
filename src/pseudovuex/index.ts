import {
  FileIo,
  FolderHandler, GovHandler,
  RnsHandler, StorageHandler,
  WalletHandler
} from 'jackal.js'
import type {
  IFileIo,
  IFileMeta,
  IFolderHandler, IGovHandler,
  IRnsHandler, IStorageHandler,
  IWalletConfig,
  IWalletHandler,
  TFileOrFFile,
  IStoragePaymentInfo
} from 'jackal.js'
import { Buffer } from "buffer"
window.Buffer = Buffer

import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type ICoin from '@/interfaces/ICoin'
import type IRnsBidItem from '@/interfaces/IRnsBidItem'
import type IRnsItem from '@/interfaces/IRnsItem'
import type IRnsForSaleItem from '@/interfaces/IRnsForSaleItem'

/* eslint prefer-const: 0 */
export let activeStore: IPseudovuex | null = null
export function getStore (): Promise<IPseudovuex> {
  return new Promise((resolve, reject) => {
    try {
      while (activeStore == null) {
        continue
      }
      resolve(activeStore)
    } catch (err) {
      reject(err)
    }
  })
  // return activeStore
}
export function setStore (store: IPseudovuex) {
  activeStore = store
}

export default class PStore implements IPseudovuex {
  readonly globalWallet: IWalletHandler
  readonly globalFileIo: IFileIo
  readonly globalRns: IRnsHandler
  readonly globalStorage: IStorageHandler
  readonly globalGov: IGovHandler
  currDir?: IFolderHandler
  private primaryRns: string
  uploadQueue: TFileOrFFile[]
  loadingStatus: boolean
  downloads: {[key: string]: HTMLAnchorElement}
  usage: IStoragePaymentInfo

  private constructor (w: IWalletHandler, f: IFileIo, r: IRnsHandler, s: IStorageHandler, g: IGovHandler) {
    this.globalWallet = w
    this.globalFileIo = f
    this.globalRns = r
    this.globalStorage = s
    this.globalGov = g
    this.primaryRns = ''
    this.uploadQueue = []
    this.loadingStatus = false
    this.downloads = {}
    this.usage = { spaceAvailable: 0, spaceUsed: 0, address: '' }
  }

  static async initStore (walletConfig: IWalletConfig) {
    console.log('wallet')
    const wallet = await WalletHandler.trackWallet(walletConfig)
    const gW = wallet
    console.log('io')
    const gF = await FileIo.trackIo(wallet)
    console.log('rns')
    const gR = await RnsHandler.trackRns(wallet)
    console.log('storage')
    const gS = await StorageHandler.trackStorage(wallet)
    console.log('gov')
    const gG = await GovHandler.trackGov(wallet)
    return new PStore(gW, gF, gR, gS, gG)
  }

  /**
   * Setters
   */
  async setCurrentFolder (dirPath: string, dest: string): Promise<void> {
    console.log('dirPath')
    console.dir(dirPath)
    console.log('dest')
    console.dir(dest)
    const hexTarget = await WalletHandler.getAbitraryMerkle(dirPath, dest)
    if (!this.globalFileIo || !this.globalWallet) throw new Error('No globalFileIo or globalWallet set!')
    // this.currDir = await this.globalFileIo.downloadFile(hexTarget, this.globalWallet.getJackalAddress(), true) as IFolderHandler
  }

  async setUsage (): Promise<void> {
    const result = await this.globalStorage.getStoragePaymentInfo(this.globalWallet.getJackalAddress())
    this.usage = (result) ? result : { spaceAvailable: 0, spaceUsed: 0, address: '' }
  }

  async purchaseStorage (duration: number, bytes: number): Promise<boolean> {
    const addr = this.globalWallet.getJackalAddress()
    await this.globalStorage.buyStorage(addr, (duration * 432000).toString(), bytes.toString())
    const latest = await this.globalStorage.getPayData(addr)
    return bytes === latest.bytes
  }

  setPrimaryRns (newPrimary: string): void {
    this.primaryRns = newPrimary
  }

  setCurrDir (newDir: any): void {
    console.dir(this)
    this.currDir = newDir
  }

  addToQueue (toAdd: TFileOrFFile[]): void {
    console.dir(toAdd)
    this.uploadQueue.push(...toAdd)
  }

  removeFromQueue (toRemove: string): void {
    this.uploadQueue = this.uploadQueue.filter((handler: TFileOrFFile) => handler.getWhoAmI() !== toRemove)
  }

  resetQueue (): void {
    this.uploadQueue = []
  }

  updateLoadingStatus (toSet: boolean): void {
    this.loadingStatus = toSet
  }

  addChildFiles (children: IFileMeta[]): void {
    if (!this.currDir) throw new Error('No currDir')
    this.currDir.addChildFiles(children)
  }

  async addAndOpenFolder (): Promise<void> {
    if (!this.currDir) throw new Error('No currDir')
    // this.currDir = await FolderHandler.trackNewFolder(this.currDir.makeChildDirInfo(folderName))

    const name = prompt('Enter New Folder Name') as string || ''
    const newDir = await FolderHandler.trackNewFolder(this.currDir.makeChildDirInfo(name))
    this.currDir.addChildDirs([name])
    // await this.globalFileIo.uploadFolders([newDir, this.currDir], this.globalWallet.getJackalAddress())
    this.currDir = newDir
  }

  /**
   * Getters
   */
  getPrimaryRns (): string {
    return this.primaryRns
  }

  getFileParent (): string {
    if (!this.currDir) throw new Error('No currDir')
    return `${this.currDir.getWhereAmI()}/${this.currDir.getWhoAmI()}`
  }

  getChildDirs (): string[] {
    return this.currDir?.getChildDirs() || []
  }

  async getJackalBalance (): Promise<string> {
    const res: ICoin = await this.globalWallet.getJackalBalance()
    return (Number(res.amount) / 1000000).toLocaleString(undefined, { maximumFractionDigits: 3 })
  }

  async getTotalClaimableRewards (): Promise<string> {
    const rewards = await this.globalGov.getTotalRewards()
    const totalRewards = rewards.total.reduce((acc: number, coin: ICoin) => {
      acc += Number(coin.amount)
      return acc
    }, 0)
    return (totalRewards / 1000000).toLocaleString()
  }

  async rnsToBech32 (rns: string): Promise<string> {
    return await this.globalRns.findMatchingAddress(rns) || ''
  }

  getLoadingStatus (): boolean {
    return this.loadingStatus
  }

  async getSingleBid (index: string) : Promise<IRnsBidItem> {
    return await this.globalRns.findSingleBid(index) || ''
  }

  async getAllBids (): Promise<string[]> {
    return await this.globalRns.findAllBids()
      .then((foundRns: IRnsBidItem[]) => foundRns.map((rns: IRnsBidItem) => rns.index))
  }

  async getSingleForSaleRnsName (rnsName: string) : Promise<IRnsForSaleItem> {
    return await this.globalRns.findSingleForSaleName(rnsName) || ''
  }

  async getAllForSaleRnsNames (): Promise<string[]> {
    return await this.globalRns.findAllForSaleNames()
      .then((foundRns: IRnsForSaleItem[]) => foundRns.map((rns: IRnsForSaleItem) => rns.name))
  }

  async getAllOwnedRnsNames (): Promise<string[]> {
    return await this.globalRns.findExistingNames()
      .then((foundRns: IRnsItem[]) => foundRns.map((rns: IRnsItem) => rns.name))
  }
}
