import { RootState } from '@/store/StoreInterfaces'
import { MiscGetters, MiscState } from '@/store/misc/Interfaces'
import { GetterTree } from 'vuex'
import { IFileIo, IRnsHandler } from 'jackal.js'

const getters: GetterTree<MiscState, RootState> & MiscGetters = {
  getNodeUrl(state: MiscState): string {
    return state.nodeUrl || ''
  },
  getJackalContractName(state: MiscState): string {
    return state.jackalContractName || ''
  },
  getJackalContractAddress(state: MiscState): string {
    return state.jackalContractAddress || ''
  },
  getJackalContract(state: MiscState): any {
    return state.jackalContract || null
  },
  getCurrentDir(state: MiscState): any {
    return state.currentDir || {}
  },
  getLoadingStatus(state: MiscState): any {
    return state.loadingStatus || false
  },
  getAllMessages(state: MiscState): any {
    return state.allMessages || []
  },
  getLightMode(state: MiscState): any {
    return state.lightMode || false
  },
  getFileIo(state: MiscState): IFileIo {
    return state.fileIo
  },
  getRnsHandler(state: MiscState): IRnsHandler {
    return state.rnsHandler
  }
}

export default getters
