export interface ChainState {
  keplr: any,
  chainId: string,
}

export interface ChainGetters {
  getKeplr(state: ChainState): any;
  getChainId(state: ChainState): string;
}
