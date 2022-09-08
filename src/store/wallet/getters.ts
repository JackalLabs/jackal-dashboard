import { RootState } from '@/store/StoreInterfaces'
import { WalletGetters, WalletState } from '@/store/wallet/Interfaces'
import { GetterTree } from 'vuex'

const getters: GetterTree<WalletState, RootState> & WalletGetters = {
  getName: (state: WalletState): string => {
    return state.name || ''
  },
  getAddress: (state: WalletState): string => {
    return state.address || ''
  },
  getBalance: (state: WalletState): number => {
    return state.scrtBalance || 0
  },
  getJKLBalance: (state: WalletState): number => {
    return state.jklBalance || 0
  },
  getSigningClient: (state: WalletState): any => {
    return state.signingClient || ''
  }
}

export default getters
