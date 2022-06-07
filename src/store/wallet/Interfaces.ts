export interface WalletState {
  name: string,
  address: string,
  scrtBalance: number
}

export interface WalletGetters {
  getName(state: WalletState): string;
  getAddress(state: WalletState): string;
  getBalance(state: WalletState): number;
}
