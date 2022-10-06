import { MiscState } from '@/store/misc/Interfaces'

const state: MiscState = {
  nodeUrl: '',
  jackalContractName: '',
  jackalContractAddress: '',
  jackalContract: null,
  currentDir: {},
  loadingStatus: false,
  allMessages: [],
  fileIo: {} as any,
  rnsHandler: {} as any
}

export default state
