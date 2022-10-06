import { GetterTree } from 'vuex'
import { IWalletHandler, OfflineSigner } from 'jackal.js'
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
  getHexAddress: (state: WalletState): Promise<string> => {
    if (!state.session) throw new Error()
    return state.session.getHexJackalAddress()
  },
  getBalance: (state: WalletState): number => {
    return state.scrtBalance || 0
  },
  getJKLBalance: (state: WalletState): number => {
    return state.jklBalance || 0
  },
  getSigningClient: (state: WalletState): OfflineSigner => {
    if (!state.signingClient) throw new Error()
    return state.signingClient
  },
  getFullWallet: (state: WalletState): IWalletHandler => {
    if (!state.session) throw new Error()
    return state.session
  },
  getInitStatus (state: WalletState): boolean {
    if (!state.session) throw new Error()
    return state.session.checkIfInit()
  }
}

export default getters
