import { MutationTree } from 'vuex'
import { FolderState } from '@/store/folders/Interfaces'

const mutations: MutationTree<FolderState> = {
  updateCurrentFolders: (state: FolderState, payload: any): void => {
    state.current = payload
  },
  updateActiveDir: (state: FolderState, payload: string): void => {
    state.activeDir = payload
  }
}

export default mutations
