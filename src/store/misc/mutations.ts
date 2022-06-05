import { MutationTree } from 'vuex'
import { MiscState } from '@/store/misc/Interfaces'

const mutations: MutationTree<MiscState> = {
  updateNodeUrl: (state: MiscState, payload: string): void => {
    state.nodeUrl = payload
  },
  updateJackalContractName: (state: MiscState, payload: string): void => {
    state.nodeUrl = payload
  },
  updateJackalContractAddress: (state: MiscState, payload: string): void => {
    state.nodeUrl = payload
  }
}

export default mutations
