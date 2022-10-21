import { createStore, ModuleTree } from 'vuex'
import { RootState } from '@/store/StoreInterfaces'
import chain from '@/store/chain'
// import files from '@/store/files'
// import folders from '@/store/folders'
import storage from '@/store/storage'
import misc from '@/store/misc'
import wallet from '@/store/wallet'

const modules: ModuleTree<RootState> = {
  chain,
  // files,
  // folders,
  storage,
  misc,
  wallet
}

export default createStore({ modules })
