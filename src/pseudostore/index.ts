import {
  WalletHandler,
  IWalletHandler,
  IWalletConfig,
  IFileIo,
  IRnsHandler,
  FileIo,
  RnsHandler,
  TFileOrFFile,
  IFileUploadHandler,
  IFileMeta,
  FolderHandler
} from 'jackal.js'
import GenericObject from '@/interfaces/IGenericObject'

// type THandlers = IFileIo | IRnsHandler | IWalletHandler
type TGlobalHandlers = 'globalFileIo' | 'globalRns' | 'globalWallet'
interface IHandlers {
  // [key: string]: THandlers
  globalFileIo?: IFileIo,
  globalRns?: IRnsHandler,
  globalWallet?: IWalletHandler
}

export const handlers: IHandlers = {}
export const ecosystem: GenericObject = {
  uploadQueue: []
}

async function processor (tracker: any, handler: TGlobalHandlers): Promise<void> {
  await tracker
    .then((result: any) => {
      console.dir(result)
      handlers[handler] = result
    })
    .catch((err: Error) => {
      console.log(err)
    })
}

export async function initWallet (config: IWalletConfig) {
  await processor(WalletHandler.trackWallet(config), 'globalWallet')
}
export async function initFileIo () {
  console.dir(handlers.globalWallet)
  await processor(FileIo.trackIo(handlers.globalWallet as IWalletHandler), 'globalFileIo')
}
export async function initRns () {
  await processor(RnsHandler.trackRns(handlers.globalWallet as IWalletHandler), 'globalRns')
}

/**
 * Setters
 */
export async function setCurrentFolder (dirPath: string, dest: string) {
  const hexTarget = await WalletHandler.getAbitraryMerkle(dirPath, dest)
  if (!handlers.globalFileIo || !handlers.globalWallet) throw new Error('No globalWallet set!')

  ecosystem.currDir = await handlers.globalFileIo.downloadFile(hexTarget, handlers.globalWallet.getJackalAddress(), true)
}
export function setPrimaryRns (newPrimary: any): void {
  ecosystem.primaryRns = newPrimary
}
export function setLoadingStatus (newStatus: boolean): void {
  ecosystem.loadingStatus = newStatus
}
export function pushToQueue (moreUploads: TFileOrFFile[]): void {
  ecosystem.uploadQueue.push(...moreUploads)
}
export function removeFromQueue (toRemove: string): void {
  ecosystem.uploadQueue.filter((handler: IFileUploadHandler) => handler.getWhoAmI() !== toRemove)
}
export function clearQueue (): void {
  ecosystem.uploadQueue = []
}
export function addChildFiles (children: IFileMeta[]): void {
  for (let i = 0; i < children.length; i++) {
    ecosystem.currDir.fileChildren[children[i].name] = children[i]
  }
}
export async function makeAndLoadFolder (folderName: string): Promise<void> {
  ecosystem.currDir = await FolderHandler.trackNewFolder(ecosystem.currDir.makeChildDirInfo(folderName))
}

/**
 * Getters
 */
// export async function getJackalBalance (): Promise<number> {
//   if (!handlers.globalWallet) throw new Error('No globalWallet set!')
//   return await handlers.globalWallet.getJackalBalance()
// }
export function getLoadingStatus (): void {
  return ecosystem.loadingStatus
}
export function getFullDirPath (): string {
  return `${ecosystem.currDir.getWhereAmI()}/${ecosystem.currDir.getWhoAmI()}`
}
