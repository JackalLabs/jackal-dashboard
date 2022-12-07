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
} from 'jackal.js'
import { Buffer } from "buffer"
window.Buffer = Buffer

import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type ICoin from '@/interfaces/ICoin'
import type IUsage from '@/interfaces/IUsage'
import type IRnsItem from '@/interfaces/IRnsItem'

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
  usage: IUsage

  private constructor (w: IWalletHandler, f: IFileIo, r: IRnsHandler, s: IStorageHandler, g: IGovHandler) {
  // private constructor (w: IWalletHandler, r: IRnsHandler, s: IStorageHandler, g: IGovHandler) {
    this.globalWallet = w
    this.globalFileIo = f
    this.globalRns = r
    this.globalStorage = s
    this.globalGov = g
    this.primaryRns = ''
    this.uploadQueue = []
    this.loadingStatus = false
    this.downloads = {}
    this.usage = { bytes: 0, used: 0, expires: 0 }
  }

  static async initStore (walletConfig: IWalletConfig) {
    const wallet = await WalletHandler.trackWallet(walletConfig)
    const gW = wallet
    const gF = await FileIo.trackIo(wallet)
    const gR = await RnsHandler.trackRns(wallet)
    const gS = await StorageHandler.trackStorage(wallet)
    const gG = await GovHandler.trackGov(wallet)
    return new PStore(gW, gF, gR, gS, gG)
    // return new PStore(gW, gR, gS, gG)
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
    const { blocksRemaining, bytes } = await this.globalStorage.getPayData(this.globalWallet.getJackalAddress())
      .catch(err => {
        console.warn(err)
        return { blocksRemaining: 0, bytes: 0 }
      })
    const { usage } = await this.globalStorage.getClientUsage(this.globalWallet.getJackalAddress())
      .catch(err => {
        console.warn(err)
        return { usage: '' }
      })
    this.usage = {
      bytes,
      used: Number(usage),
      expires: blocksRemaining
    }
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

  async addAndOpenFolder (folderName: string): Promise<void> {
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

  async getAllOwnedRnsNames (): Promise<string[]> {
    return await this.globalRns.findExistingNames()
      .then((foundRns: IRnsItem[]) => foundRns.map((rns: IRnsItem) => rns.name))
  }
}
