import { Module } from 'vuex'
import { FolderState } from '@/store/folders/Interfaces'
import { RootState } from '@/store/StoreInterfaces'

import state from '@/store/folders/state'
import getters from '@/store/folders/getters'
import mutations from '@/store/folders/mutations'

const chain: Module<FolderState, RootState> = {
  state,
  getters,
  mutations
}

export default chain
