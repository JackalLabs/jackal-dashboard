import { IWalletHandler, OfflineSigner } from 'jackal.js'

export interface WalletState {
  name: string,
  address: string,
  scrtBalance: number,
  jklBalance: number,
  signingClient: OfflineSigner,
  session: IWalletHandler,
}

export interface WalletGetters {
  getName(state: WalletState): string;
  getAddress(state: WalletState): string;
  getBalance(state: WalletState): number;
  getJKLBalance(state: WalletState): number;
  getSigningClient(state: WalletState): any;
}
