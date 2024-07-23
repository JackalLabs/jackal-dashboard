import { defineStore } from 'pinia'
import { ref } from 'vue'
import { IClientHandler } from '@jackallabs/jackal.js'
import { IReadyStates } from '@/interfaces'

export const useJackalStore = defineStore('jackal', () => {
  const ready = ref<IReadyStates>({})
  const client = ref<IClientHandler | null>(null)

  function selectWallet(wallet: string): void {

  }

  return {
    ready
  }
})
