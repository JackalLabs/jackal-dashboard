import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TSelectedWallet } from '@/types/misc.ts'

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

  return {
    selectedWallet,
    readSelectedWallet,
    saveSelectedWallet,
  }
})
