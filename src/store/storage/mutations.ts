import { MutationTree } from 'vuex'
import { IFileMeta, IFolderHandler, IFileUploadHandler, FolderHandler } from 'jackal.js'
import { StorageState } from '@/store/storage/Interfaces'

const mutations: MutationTree<StorageState> = {
  loadFolder: (state: StorageState, payload: IFolderHandler): void => {
    state.currentDir = payload
  },
  makeAndLoadChild: async (state: StorageState, payload: string): Promise<void> => {
    state.currentDir = await FolderHandler.trackNewFolder(state.currentDir.makeChildDirInfo(payload))
  },
  determineChildMerkle (state: StorageState, payload: string): Promise<string> {
    return state.currentDir.getChildMerkle(payload)
  },
  addChildFolders: (state: StorageState, payload: string[]): void => {
    state.currentDir.addChildDirs(payload)
  },
  addFiles: (state: StorageState, payload: IFileMeta[]): void => {
    state.currentDir.addChildFiles(payload)
  },
  removeChildFolders: (state: StorageState, payload: string[]): void => {
    state.currentDir.removeChildDirs(payload)
  },
  removeFiles: (state: StorageState, payload: string[]): void => {
    state.currentDir.removeChildFiles(payload)
  },
  addToQueue: (state: StorageState, toAdd: IFileUploadHandler[]): void => {
    state.uploadQueue.push(...toAdd)
  },
  removeQueueItem: (state: StorageState, toRemove: string): void => {
    state.uploadQueue = state.uploadQueue.filter((handler: IFileUploadHandler) => handler.getWhoAmI() !== toRemove)
  },
  resetUploadQueue: (state: StorageState): void => {
    state.uploadQueue = []
  }
}

export default mutations
