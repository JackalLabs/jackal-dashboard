import { GetterTree } from 'vuex'
import { IFolderFileHandler, IFileHandler, IFileMeta } from 'jackal.js'
import { RootState } from '@/store/StoreInterfaces'
import { StorageGetters, StorageState } from '@/store/storage/Interfaces'

const getters: GetterTree<StorageState, RootState> & StorageGetters = {
  getWhoAmI (state: StorageState): string {
    if (!state.currentDir) throw new Error()
    return state.currentDir.getWhoAmI()
  },
  getWhereAmI (state: StorageState): string {
    if (!state.currentDir) throw new Error()
    return state.currentDir.getWhereAmI()
  },
  getChildFolders (state: StorageState): string[] {
    if (!state.currentDir) throw new Error()
    return state.currentDir.getChildDirs()
  },
  getFileNames (state: StorageState): string[] {
    if (!state.currentDir) throw new Error()
    return Object.keys(state.currentDir.getChildFiles())
  },
  getFileDetails (state: StorageState, name: string): IFileMeta {
    if (!state.currentDir) throw new Error()
    // @ts-ignore
    return state.currentDir.getChildFiles()[name]
  },
  getUploadQueue (state: StorageState): IFileHandler[] {
    return state.uploadQueue
  },
  getUploadQueueNames (state: StorageState): string[] {
    return state.uploadQueue.map((handler: IFileHandler) => handler.getName())
  },
  extractFolder (state: StorageState): IFolderFileHandler {
    if (!state.currentDir) throw new Error()
    return state.currentDir
  }
}

export default getters
