import { WalletState } from '@/store/wallet/Interfaces'

const state: WalletState = {
  name: '',
  address: '',
  scrtBalance: 0,
  jklBalance: 0,
  signingClient: {} as any,
  session: {} as any
}

export default state
