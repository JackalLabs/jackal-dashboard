import { GetterTree } from 'vuex'
import { OfflineSigner } from 'jackal.js'
import { RootState } from '@/store/StoreInterfaces'
import { WalletGetters, WalletState } from '@/store/wallet/Interfaces'

const getters: GetterTree<WalletState, RootState> & WalletGetters = {
  getName: (state: WalletState): string => {
    return state.name || ''
  },
  getAddress: (state: WalletState): string => {
    if (!state.session) throw new Error()
    return state.session.getJackalAddress()
  },
  getBalance: (state: WalletState): number => {
    return state.scrtBalance || 0
  },
  getJKLBalance: (state: WalletState): number => {
    return state.jklBalance || 0
  },
  getSigningClient: (state: WalletState): OfflineSigner | null => {
    return state.signingClient
  }
}

export default getters
