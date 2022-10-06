import { IFileIo, IRnsHandler } from 'jackal.js'

export interface MiscState {
  nodeUrl: string,
  jackalContractName: string,
  jackalContractAddress: string,
  jackalContract: any,
  currentDir: any,
  loadingStatus: boolean,
  allMessages: any,
  fileIo: IFileIo,
  rnsHandler: IRnsHandler
}

export interface MiscGetters {
  getNodeUrl(state: MiscState): string;
  getJackalContractName(state: MiscState): string;
  getJackalContractAddress(state: MiscState): string;
  getJackalContract(state: MiscState): any;
  getCurrentDir(state: MiscState): any;
  getLoadingStatus(state: MiscState): boolean;
  getAllMessages(state: MiscState): any;
  getFileIo(state: MiscState): IFileIo | null;
  getRnsHandler(state: MiscState): IRnsHandler | null;
}
