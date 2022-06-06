export interface MiscState {
  nodeUrl: string,
  jackalContractName: string,
  jackalContractAddress: string,
  currentDir: any
}

export interface MiscGetters {
  getNodeUrl(state: MiscState): string;
  getJackalContractName(state: MiscState): string;
  getJackalContractAddress(state: MiscState): string;
  getCurrentDir(state: MiscState): any;
}
