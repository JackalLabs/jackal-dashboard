import { createStore, ModuleTree } from 'vuex'
import { RootState } from '@/store/StoreInterfaces'
import wallet from '@/store/wallet'
import chain from '@/store/chain'

const modules: ModuleTree<RootState> = {
  chain,
  wallet
}

export default createStore({ modules })
