import { RootState } from '@/store/StoreInterfaces'
import { FileGetters, FileState } from '@/store/files/Interfaces'
import { GetterTree } from 'vuex'

const getters: GetterTree<FileState, RootState> & FileGetters = {
  getQueue: (state: FileState): any => {
    return state.queue || []
  },
  getCurrentFiles: (state: FileState): any => {
    return state.current || []
  }
}

export default getters
