import { MutationTree } from 'vuex'
import { FolderState } from '@/store/folders/Interfaces'

const mutations: MutationTree<FolderState> = {
  loadFolder (state: FolderState, payload: any) {
    state.activeDir = payload
  },
  updateCurrentFolders: (state: FolderState, payload: any): void => {
    state.current = payload
  },
  updateActiveDir: (state: FolderState, payload: string): void => {
    state.activeDir = payload
  }
}

export default mutations
