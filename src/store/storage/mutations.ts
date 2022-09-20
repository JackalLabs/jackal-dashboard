import { MutationTree } from 'vuex'
import { StorageState } from '@/store/folders/Interfaces'
import { IFileMeta, IFolderFileHandler } from 'jackal.js'

const mutations: MutationTree<StorageState> = {
  loadFolder (state: StorageState, payload: IFolderFileHandler) {
    state.currentDir = payload
  },
  addChildFolders (state: StorageState, payload: string[]) {
    state.currentDir.addChildDirs(payload)
  },
  addFiles (state: StorageState, payload: IFileMeta[]) {
    state.currentDir.addChildFiles(payload)
  },
  removeChildFolders (state: StorageState, payload: string[]) {
    state.currentDir.removeChildDirs(payload)
  },
  removeFiles (state: StorageState, payload: string[]) {
    state.currentDir.removeChildFiles(payload)
  },
  resetUploadQueue (state: StorageState) {
    state.uploadQueue = []
  }
}

export default mutations
