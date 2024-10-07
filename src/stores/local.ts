import { defineStore } from 'pinia'
import { Ref, ref, watch } from 'vue'
import type { TSelectedWallet } from '@/types/misc.ts'
import { IBaseMetaData } from '@jackallabs/jackal.js'

export const useLocalStore = defineStore('local', () => {
  const selectedWallet = ref('')
  const nameInput = ref('')
  const isMobile = ref(false)
  const isUploading = ref(false)

  watch(nameInput, async (newName, oldName) => {
    const isValid = /^[a-zA-Z0-9_\-@ .]*$/.test(newName);  // Allow letters, numbers, underscores, spaces, and periods

    if (!isValid) {
      // Handle invalid input, for example, reset to oldName or give feedback
      nameInput.value = oldName;  // Reset to the old valid name
    }
  });

  function checkScreenSize() {
    if (document.hasFocus()) {
      isMobile.value = window.innerWidth < 700;
    }
  }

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

  //WalletInfo, Referral, App
  const bigPopup = ref(0)
  function closePopup() {
    bigPopup.value = 0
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
  const multiSelected: Ref<Array<IBaseMetaData>> = ref([])

  const isShiftPressed: Ref<boolean> = ref(false)

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Meta') {
      isShiftPressed.value = true
    }
  }
  function handleKeyUp(event: KeyboardEvent) {
    if (event.key === 'Meta') {
      isShiftPressed.value = false
    }
  }
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)

  return {
    selectedWallet,
    readSelectedWallet,
    saveSelectedWallet,
    bigPopup,
    closePopup,
    dragAndDrop,
    modalOpen,
    closeModal,
    selectedFolder,
    multiSelected,
    isShiftPressed,
    nameInput,
    checkScreenSize,
    isMobile,
    isUploading
  }
})
