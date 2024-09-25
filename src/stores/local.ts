import { defineStore } from 'pinia'
import { Ref, ref } from 'vue'
import type { TSelectedWallet } from '@/types/misc.ts'
import { IFileMetaData } from '@jackallabs/jackal.js'

export const useLocalStore = defineStore('local', () => {
  const selectedWallet = ref('')
  function readSelectedWallet(): void {
    selectedWallet.value = readLocalStorage('selectedWallet') || ''
  }
  function saveSelectedWallet(source: TSelectedWallet = ''): void {
    writeLocalStorage('selectedWallet', source)
  }

  function readLocalStorage(tag: string): string | null {
    return localStorage.getItem(tag)
  }

  function writeLocalStorage(tag: string, value: string): void {
    localStorage.setItem(tag, value)
  }

  //
  const walletInfoVisibility = ref(false)
  function toggleWalletInfo(): void {
    walletInfoVisibility.value = !walletInfoVisibility.value
  }

  const appVisibility = ref(false)
  function toggleApps(): void {
    appVisibility.value = !appVisibility.value
  }

  const modalOpen = ref(0)

  function closeModal() {
    modalOpen.value = 0
    selectedFolder.value = ''
  }

  //
  const dragAndDrop = ref()
  dragAndDrop.value = false

  // User Clicks on File/Folder
  const selectedFolder: Ref<string> = ref('')

  // Multiselect with checkbox
  const multiSelected: Ref<Array<IFileMetaData>> = ref([])

  const isShiftPressed: Ref<boolean> = ref(false)

  function handleKeyDown(event: KeyboardEvent) {
    console.log(event.key, "is down")

    if (event.key === 'Meta') {
      isShiftPressed.value = true;
    }
  }
  function handleKeyUp(event: KeyboardEvent) {
    console.log(event.key, "is up")
    if (event.key === 'Meta') {
      isShiftPressed.value = false;
    }
  }
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);

  return {
    selectedWallet,
    readSelectedWallet,
    saveSelectedWallet,
    walletInfoVisibility,
    appVisibility,
    toggleWalletInfo,
    toggleApps,
    dragAndDrop,
    modalOpen,
    closeModal,
    selectedFolder,
    multiSelected,
    isShiftPressed
  }
})
