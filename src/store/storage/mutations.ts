import { MutationTree } from 'vuex'
import { IFileMeta, IFolderFileHandler, TFileOrFFile } from 'jackal.js'
import { StorageState } from '@/store/storage/Interfaces'

const mutations: MutationTree<StorageState> = {
  loadFolder (state: StorageState, payload: IFolderFileHandler) {
    state.currentDir = payload
  },
  addChildFolders (state: StorageState, payload: string[]) {
    state.currentDir?.addChildDirs(payload)
  },
  addFiles (state: StorageState, payload: IFileMeta[]) {
    state.currentDir?.addChildFiles(payload)
  },
  removeChildFolders (state: StorageState, payload: string[]) {
    state.currentDir?.removeChildDirs(payload)
  },
  removeFiles (state: StorageState, payload: string[]) {
    state.currentDir?.removeChildFiles(payload)
  },
  addToQueue (state: StorageState, toAdd: TFileOrFFile[]) {
    state.uploadQueue.push(...toAdd)
  },
  removeQueueItem (state: StorageState, toRemove: string) {
    state.uploadQueue = state.uploadQueue.filter((handler: TFileOrFFile) => handler.getName() !== toRemove)
  },
  resetUploadQueue (state: StorageState) {
    state.uploadQueue = []
  }
}

export default mutations
