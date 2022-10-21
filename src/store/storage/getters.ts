import { GetterTree } from 'vuex'
import { IFolderHandler, IFileUploadHandler, IFileMeta } from 'jackal.js'
import { RootState } from '@/store/StoreInterfaces'
import { StorageGetters, StorageState } from '@/store/storage/Interfaces'

const getters: GetterTree<StorageState, RootState> & StorageGetters = {
  getMerkle (state: StorageState): Promise<string> {
    return state.currentDir.getMerklePath()
  },
  getWhoAmI (state: StorageState): string {
    return state.currentDir.getWhoAmI()
  },
  getWhereAmI (state: StorageState): string {
    return state.currentDir.getWhereAmI()
  },
  getChildFolders (state: StorageState): string[] {
    return state.currentDir.getChildDirs()
  },
  getFileNames (state: StorageState): string[] {
    return Object.keys(state.currentDir.getChildFiles())
  },
  getFileDetails (state: StorageState, name: string): IFileMeta {
    return state.currentDir.getChildFiles()[name]
  },
  getUploadQueue (state: StorageState): IFileUploadHandler[] {
    return state.uploadQueue
  },
  getUploadQueueNames (state: StorageState): string[] {
    return state.uploadQueue.map((handler: IFileUploadHandler) => handler.getWhoAmI())
  },
  extractFolder (state: StorageState): IFolderHandler {
    return state.currentDir
  }
}

export default getters
