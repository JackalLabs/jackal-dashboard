import { MutationTree } from 'vuex'
import { ChainState } from '@/store/chain/Interfaces'

const mutations: MutationTree<ChainState> = {
  updateKeplr: (state: ChainState, payload: any): void => {
    state.keplr = payload
  },
  updateChainId: (state: ChainState, payload: string): void => {
    state.chainId = payload
  }
}

export default mutations
