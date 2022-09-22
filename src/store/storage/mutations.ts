import { MutationTree } from 'vuex'
import { IFileMeta, IFolderFileHandler, IFileHandler, FolderFileHandler } from 'jackal.js'
import { StorageState } from '@/store/storage/Interfaces'

const mutations: MutationTree<StorageState> = {
  loadFolder: (state: StorageState, payload: IFolderFileHandler): void => {
    state.currentDir = payload
  },
  makeAndLoadChild: async (state: StorageState, payload: string): Promise<void> => {
    // todo - right way
    // state.currentDir = await FolderFileHandler.trackNewFolder(state.currentDir.makeChildDirInfo(payload))
    // compile way
    state.currentDir = await FolderFileHandler.trackNewFolder()
  },
  addChildFolders: (state: StorageState, payload: string[]): void => {
    if (!state.currentDir) throw new Error()
    state.currentDir.addChildDirs(payload)
  },
  addFiles: (state: StorageState, payload: IFileMeta[]): void => {
    if (!state.currentDir) throw new Error()
    state.currentDir.addChildFiles(payload)
  },
  removeChildFolders: (state: StorageState, payload: string[]): void => {
    if (!state.currentDir) throw new Error()
    state.currentDir.removeChildDirs(payload)
  },
  removeFiles: (state: StorageState, payload: string[]): void => {
    if (!state.currentDir) throw new Error()
    state.currentDir.removeChildFiles(payload)
  },
  addToQueue: (state: StorageState, toAdd: IFileHandler[]): void => {
    state.uploadQueue.push(...toAdd)
  },
  removeQueueItem: (state: StorageState, toRemove: string): void => {
    state.uploadQueue = state.uploadQueue.filter((handler: IFileHandler) => handler.getName() !== toRemove)
  },
  resetUploadQueue: (state: StorageState): void => {
    state.uploadQueue = []
  }
}

export default mutations
