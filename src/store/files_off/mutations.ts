import { MutationTree } from 'vuex'
import { FileState } from '@/store/files/Interfaces'

const mutations: MutationTree<FileState> = {
  updateQueue: (state: FileState, payload: any): void => {
    state.queue = payload
  },
  updateCurrentFiles: (state: FileState, payload: any): void => {
    state.current = payload
  }
}

export default mutations
