import { Module } from 'vuex'
import { StorageState } from '@/store/storage/Interfaces'
import { RootState } from '@/store/StoreInterfaces'

import state from '@/store/storage/state'
import getters from '@/store/storage/getters'
import mutations from '@/store/storage/mutations'

const chain: Module<StorageState, RootState> = {
  state,
  getters,
  mutations
}

export default chain
