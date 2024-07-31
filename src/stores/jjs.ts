import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  ClientHandler,
  IAvailableWallets,
  IClientHandler,
  IClientSetup,
  IStorageHandler,
  TWalletExtensionNames
} from '@jackallabs/jackal.js'
import { IReadyStates } from '@/interfaces'
import { TSelectedWallet } from '@/types/misc.ts'
import { mainnet } from '@/stores/configs.ts'

export const useJackalStore = defineStore('jackal', () => {
  const address = ref('')
  const ready = ref<IReadyStates>({})
  const availableWallets = ref<IAvailableWallets>(ClientHandler.detectAvailableWallets())
  const client = ref<IClientHandler | null>(null)
  const storage = ref<IStorageHandler | null>(null)

  async function init(wallet: TSelectedWallet): Promise<void> {
    if (client.value) {
      return
    } else {
      const details: IClientSetup = { ...mainnet, selectedWallet: wallet as TWalletExtensionNames }
      client.value = await ClientHandler.connect(details)
      storage.value = await client.value.createStorageHandler()

      address.value = client.value.getJackalAddress()
      ready.value.existingKey = await client.value.myPubKeyIsPublished()
      ready.value.storage = (await storage.value.planStatus()).active

    }
  }

  async function upgradeStorageHandler() {
    if (storage.value) {
      await storage.value.upgradeSigner()
      ready.value.signer = true
    }
  }

  return {
    init,
    upgradeStorageHandler,

    address,
    ready,
    availableWallets
  }
})
