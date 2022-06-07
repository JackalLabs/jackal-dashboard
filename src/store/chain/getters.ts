import { RootState } from '@/store/StoreInterfaces'
import { ChainGetters, ChainState } from '@/store/chain/Interfaces'
import { GetterTree } from 'vuex'

const getters: GetterTree<ChainState, RootState> & ChainGetters = {
  getKeplr: (state: ChainState): any => {
    return state.keplr
  },
  getChainId: (state: ChainState): string => {
    return state.chainId || ''
  }
}

export default getters
