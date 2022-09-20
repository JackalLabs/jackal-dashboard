export interface FileState {
  queue: any,
  current: any,
}

export interface FileGetters {
  getQueue(state: FileState): any;
  getCurrentFiles(state: FileState): any;
}
