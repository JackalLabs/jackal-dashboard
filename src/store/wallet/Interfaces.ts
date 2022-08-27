export interface WalletState {
  name: string,
  address: string,
  scrtBalance: number,
  jklBalance: number
}

export interface WalletGetters {
  getName(state: WalletState): string;
  getAddress(state: WalletState): string;
  getBalance(state: WalletState): number;
  getJKLBalance(state: WalletState): number;
}
