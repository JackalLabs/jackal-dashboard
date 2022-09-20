import { RootState } from '@/store/StoreInterfaces'
import { FolderGetters, FolderState } from '@/store/folders/Interfaces'
import { GetterTree } from 'vuex'

const getters: GetterTree<FolderState, RootState> & FolderGetters = {
  getCurrentFolders: (state: FolderState): any => {
    return state.current
  },
  getActiveDir (state: FolderState): string {
    return state.activeDir || ''
  },
  getWhoAmI (state: FolderState): string {
    return state.activeDir.getWhoAmI()
  }
}

export default getters
