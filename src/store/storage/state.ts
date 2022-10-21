import { StorageState } from '@/store/storage/Interfaces'

const state: StorageState = {
  currentDir: {} as any,
  uploadQueue: [],
  activeFiles: []
}

export default state
