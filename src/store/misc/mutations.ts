import { MutationTree } from 'vuex'
import { MiscState } from '@/store/misc/Interfaces'

const mutations: MutationTree<MiscState> = {
  updateNodeUrl: (state: MiscState, payload: string): void => {
    state.nodeUrl = payload
  },
  updateJackalContractName: (state: MiscState, payload: string): void => {
    state.jackalContractName = payload
  },
  updateJackalContractAddress: (state: MiscState, payload: string): void => {
    state.jackalContractAddress = payload
  },
  updateCurrentDir: (state: MiscState, payload: string): void => {
    state.currentDir = payload
  }
}

export default mutations
