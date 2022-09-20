import { WalletState } from '@/store/wallet/Interfaces'

const state: WalletState = {
  name: '',
  address: '',
  scrtBalance: 0,
  jklBalance: 0,
  signingClient: null,
  session: null
}

export default state
