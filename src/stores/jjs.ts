import { defineStore } from 'pinia'
import { Ref, ref } from 'vue'
import {
  ClientHandler,
  IAvailableWallets,
  IClientHandler,
  IClientSetup,
  IStorageHandler,
  IRnsHandler,
  TWalletExtensionNames,
  TSharedRootMetaDataMap,
  IFileMetaData,
  IStorageStatus,
  IFolderMetaData
} from '@jackallabs/jackal.js'
import { IReadyStates } from '@/interfaces'
import { TSelectedWallet } from '@/types/misc.ts'
import { mainnet } from '@/stores/configs.ts'
// import { testnet } from '@/stores/configs.ts'

import { toast } from 'vue3-toastify'
import { useLocalStore } from './local'

export const useJackalStore = defineStore('jackal', () => {
  const address = ref('')
  const storagePlanStatus: Ref<IStorageStatus | undefined> = ref()
  const ready = ref<IReadyStates>({})
  const currDir = ref<string>('')
  const availableWallets = ref<IAvailableWallets>(
    ClientHandler.detectAvailableWallets()
  )
  const client = ref<IClientHandler | null>(null)
  const storage = ref<IStorageHandler | null>(null)

  const childFolders = ref<IFolderMetaData[]>([])
  const childFiles = ref<IFileMetaData[]>([])
  const sharing = ref<TSharedRootMetaDataMap>({})

  const rns = ref<IRnsHandler | null>(null)
  const building = ref<boolean>(false)

  async function init(wallet: TSelectedWallet): Promise<void> {
    if (client.value) {
      return
    } else {
      const details: IClientSetup = {
        ...mainnet,
        selectedWallet: wallet as TWalletExtensionNames
      }

      try {
        client.value = await ClientHandler.connect(details)
      } catch (err: any) {
        return err
      }

      address.value = client.value.getJackalAddress()
      currDir.value = 'Home'

      try {
        rns.value = await client.value.createRnsHandler()
      } catch (err: any) {
        return err
      }

      try {
        storage.value = await client.value.createStorageHandler()
      } catch (err: any) {
        return err
      }

      try {
        ready.value.existingKey = await client.value.myPubKeyIsPublished()
      } catch (err: any) {
        console.warn(err)
      }

      // !todo
      // try {
      //   ready.value.createdKey = await
      // } catch (error: any) {
      //   return error
      // }

      try {
        storagePlanStatus.value = await storage.value.planStatus()
        ready.value.storage = storagePlanStatus.value.active
      } catch (err: any) {
        console.warn(err)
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
    } else {
      console.warn("storage handler is not ready")
    }
  }

  function isBuilding(): boolean {
    return building.value
  }

  async function buildChildren() {
    if (!storage.value) {
      throw new Error('Storage must be connected first')
    }

    useLocalStore().multiSelected = []
    building.value = true

    const t = toast.loading(`Building ${currDir.value}`)

    if (currDir.value == 'Home') {
      try {
        await storage.value.loadDirectory({ path: currDir.value })
      } catch (e) {
        await storage.value.initStorage()
        await storage.value.loadDirectory({ path: currDir.value })
      }
    } else {
      await storage.value.loadDirectory({ path: currDir.value })
    }
    childFolders.value = storage.value.listChildFolderMetas()
    childFiles.value = storage.value.listChildFileMetas()
    sharing.value = storage.value.readSharing()
    building.value = false

    toast.remove(t)
  }

  async function getStoragePlanInfo() {
    if (!storage.value) {
      throw ("Storage is not enabled yet")
    }

    storagePlanStatus.value = await storage.value.planStatus()
    if (!storagePlanStatus.value) {
      return
    }

    let timeLeft

    const { spaceAvailable, spaceUsed, end } = await storagePlanStatus.value.info
    const sp = spaceAvailable / 3
    const sa = spaceUsed / 3
    const gbUsed = (sa / Math.pow(10, 9)).toFixed(2)
    const gbAvailable = sp / Math.pow(10, 9)

    const diffTime = Math.abs(end - (new Date() as any))
    const timeLeftInDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    const timeLeftInYears = timeLeftInDays / 365

    if (timeLeftInYears < 1) {
      timeLeft = `${timeLeftInDays} days`
    } else {
      timeLeft = `${timeLeftInYears.toFixed(2)} years`
    }


    return { gbUsed, gbAvailable, timeLeft }
  }

  async function downloadFile(meta: IFileMetaData) {
    if (!storage.value) {
      throw new Error('Storage must be connected first')
    }

    await toast.promise(
      storage.value?.downloadFile(meta.location, { progress: 0, chunks: [] }),
      {
        pending: 'Downloading file...',
        error: 'Could not download file',
        success: 'Downloaded file!'
      }
    )
  }

  return {
    init,
    upgradeStorageHandler,
    buildChildren,
    getStoragePlanInfo,

    storage,
    client,
    rns,

    address,
    childFolders,
    childFiles,
    ready,
    storagePlanStatus,
    availableWallets,
    currDir,
    downloadFile,
    isBuilding,

  }
})
