import { Module } from 'vuex'
import { FileState } from '@/store/files/Interfaces'
import { RootState } from '@/store/StoreInterfaces'

import state from '@/store/files/state'
import getters from '@/store/files/getters'
import mutations from '@/store/files/mutations'

const files: Module<FileState, RootState> = {
  state,
  getters,
  mutations
}

export default files
