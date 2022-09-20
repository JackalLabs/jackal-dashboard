import { StorageState } from '@/store/storage/Interfaces'

const state: StorageState = {
  currentDir: null,
  uploadQueue: [],
  activeFiles: []
}

export default state
