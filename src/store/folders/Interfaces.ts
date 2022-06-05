export interface FolderState {
  current: any,
  activeDir: string
}

export interface FolderGetters {
  getCurrentFolders(state: FolderState): any;
  getActiveDir(state: FolderState): string;
}
