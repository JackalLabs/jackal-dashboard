import { MutationTree } from 'vuex'
import { WalletHandler } from 'jackal.js'
import { WalletState } from '@/store/wallet/Interfaces'

const mutations: MutationTree<WalletState> = {
  updateName: (state: WalletState, payload: string): void => {
    state.name = payload
  },
  updateAddress: (state: WalletState, payload: string): void => {
    state.address = payload
  },
  updateBalance: (state: WalletState, payload: number): void => {
    state.scrtBalance = Number(payload) || 0
  },
  updateJKLBalance: (state: WalletState, payload: number): void => {
    state.jklBalance = Number(payload) || 0
  },
  updateSigningClient: (state: WalletState, payload: number): void => {
    state.signingClient = payload
  },
  bootWallet: async (state: WalletState): Promise<void> => {
    const session = await WalletHandler.trackWallet()
    state.session = session
    state.signingClient = session.getSigner()
  }
}

export default mutations
