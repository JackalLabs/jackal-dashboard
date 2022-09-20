import { IFileIo } from 'jackal.js'

export interface WalletState {
  name: string,
  address: string,
  scrtBalance: number,
  jklBalance: number,
  signingClient: any,
  session: IFileIo | null,
}

export interface WalletGetters {
  getName(state: WalletState): string;
  getAddress(state: WalletState): string;
  getBalance(state: WalletState): number;
  getJKLBalance(state: WalletState): number;
  getSigningClient(state: WalletState): any;
}
