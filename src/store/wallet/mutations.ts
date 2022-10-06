import { MutationTree } from 'vuex'
import { WalletHandler } from 'jackal.js'
import { WalletState } from '@/store/wallet/Interfaces'
import GenericObject from '@/interfaces/IGenericObject'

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
  initAccount: async (state: WalletState): Promise<void> => {
    if (!state.session) throw new Error()
    await state.session.initAccount()
  },
  updateSigningClient: (state: WalletState, payload: number): void => {
    state.signingClient = payload
  },
  bootWallet: async (state: WalletState, payload: GenericObject): Promise<void> => {
    const session = await WalletHandler.trackWallet(payload)
    state.session = session
    state.signingClient = session.getSigner()
  }
}

export default mutations
