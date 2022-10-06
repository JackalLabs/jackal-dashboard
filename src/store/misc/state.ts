import { MiscState } from '@/store/misc/Interfaces'

const state: MiscState = {
  nodeUrl: '',
  jackalContractName: '',
  jackalContractAddress: '',
  jackalContract: null,
  currentDir: {},
  loadingStatus: false,
  allMessages: [],
  fileIo: null,
  rnsHandler: null
}

export default state
