import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  ClientHandler,
  IAvailableWallets,
  IClientHandler,
  IClientSetup,
  IStorageHandler,
  IRnsHandler,
  TWalletExtensionNames,
  TSharedRootMetaDataMap,
  IFileMetaData
} from '@jackallabs/jackal.js'
import { IReadyStates } from '@/interfaces'
import { TSelectedWallet } from '@/types/misc.ts'
import { mainnet, testnet } from '@/stores/configs.ts'

export const useJackalStore = defineStore('jackal', () => {
  const address = ref('')
  const displayName = ref('')
  const storagePlanStatus = ref({})
  const ready = ref<IReadyStates>({})
  const queue = ref<string[]>([])
  const currDir = ref('')
  const availableWallets = ref<IAvailableWallets>(
    ClientHandler.detectAvailableWallets()
  )
  const client = ref<IClientHandler | null>(null)
  const storage = ref<IStorageHandler | null>(null)

  const childFolders = ref<string[]>([])
  const childFiles = ref<IFileMetaData[]>([])
  const waitingToShare = ref(0)
  const sharing = ref<TSharedRootMetaDataMap>({})

  const rns = ref<IRnsHandler | null>(null)

  async function init(wallet: TSelectedWallet): Promise<void> {
    if (client.value) {
      return
    } else {
      console.log('init-ing...')

      const details: IClientSetup = {
        // ...mainnet,
        ...testnet,
        selectedWallet: wallet as TWalletExtensionNames
      }

      try {
        client.value = await ClientHandler.connect(details)
      } catch (error: any) {
        return error
      }

      address.value = client.value.getJackalAddress()
      // displayName.value =

      try {
        rns.value = await client.value.createRnsHandler()
      } catch (error: any) {
        return error
      }

      try {
        storage.value = await client.value.createStorageHandler()
      } catch (error: any) {
        return error
      }

      try {
        ready.value.existingKey = await client.value.myPubKeyIsPublished()
      } catch (error: any) {
        return error
      }

      // !todo
      // try {
      //   ready.value.createdKey = await
      // } catch (error: any) {
      //   return error
      // }

      try {
        storagePlanStatus.value = await storage.value.planStatus()
        ready.value.storage = (await storage.value.planStatus()).active
      } catch (error: any) {
        return error
      }

      // try {
      //   await storage.value.convert()
      // } catch (error: any) {
      //   console.error(error)
      //   try {
      //     storage.value.loadProviderPool()
      //     await storage.value.initStorage()
      //     // await storage.value.loadDirectory()
      //   } catch (error: any) {
      //     console.error(error)
      //   }
      // }

      // // await checkForPublishedKey()
    }
  }

  async function upgradeStorageHandler() {
    if (storage.value) {
      await storage.value.upgradeSigner()
      ready.value.signer = true
    }
  }

  async function buyStorage(gbs: number, days: number) {
    if (!storage.value) {
      throw new Error('Storage must be connected first')
    }
    try {
      await storage.value.buyMyStoragePlan(gbs, days)
    } catch (err: any) {
      console.error(err)
    }
  }

  async function buildChildren() {
    if (!storage.value) {
      throw new Error('Storage must be connected first')
    }
    await storage.value.loadDirectory('Home')
    console.log('buildChildren...')
    childFolders.value = storage.value.listChildFolders()
    childFiles.value = storage.value.listChildFileMetas()
    sharing.value = storage.value.readSharing()
  }

  async function testFunction() {}

  return {
    init,
    upgradeStorageHandler,
    buildChildren,
    buyStorage,
    testFunction,

    address,
    childFolders,
    childFiles,
    ready,
    storagePlanStatus,
    availableWallets,
    storage
  }
})
