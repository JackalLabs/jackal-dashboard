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
  const walletInfoVisibility = ref()
  walletInfoVisibility.value = false
  function toggleWalletInfo(): void {
    walletInfoVisibility.value = !walletInfoVisibility.value
  }

  const modalOpen = ref(0)

  function closeModal() {
    modalOpen.value = 0
  }



  //
  const dragAndDrop = ref()
  dragAndDrop.value = false

  // User Clicks on File/Folder
  const userSelected: Ref<IFileMetaData | undefined> = ref()

  return {
    selectedWallet,
    readSelectedWallet,
    saveSelectedWallet,
    walletInfoVisibility,
    toggleWalletInfo,
    dragAndDrop,
    userSelected,
    modalOpen,
    closeModal,
  }
})
