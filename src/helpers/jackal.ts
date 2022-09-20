import { FileIo, WalletHandler } from 'jackal.js'

import store from '../store'

export const wallet = await WalletHandler.trackWallet()
export const fileIo = await FileIo.trackIo(wallet, '', '')
