import { GetterTree } from 'vuex'
import { IFolderFileHandler, TFileOrFFile } from 'jackal.js'
import { RootState } from '@/store/StoreInterfaces'
import { StorageGetters, StorageState } from '@/store/storage/Interfaces'

const getters: GetterTree<StorageState, RootState> & StorageGetters = {
  getWhoAmI (state: StorageState): string {
    return state.currentDir.getWhoAmI()
  },
  getChildFolders (state: StorageState): string[] {
    return state.currentDir.getChildDirs()
  },
  getFileNames (state: StorageState): string[] {
    return Object.keys(state.currentDir.getChildFiles())
  },
  getFileDetails (state: StorageState, name: string): string {
    return state.currentDir.getChildFiles()[name]
  },
  getUploadQueue (state: StorageState): TFileOrFFile {
    return state.uploadQueue
  },
  extractFolder (state: StorageState): IFolderFileHandler {
    return state.currentDir
  }
}

export default getters
