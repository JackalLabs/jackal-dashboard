import { Module } from 'vuex'
import { ChainState } from '@/store/chain/Interfaces'
import { RootState } from '@/store/StoreInterfaces'

import state from '@/store/chain/state'
import getters from '@/store/chain/getters'
import mutations from '@/store/chain/mutations'

const chain: Module<ChainState, RootState> = {
  state,
  getters,
  mutations
}

export default chain
