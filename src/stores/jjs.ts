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
  IFileMetaData,
  IStorageStatus,
  IFolderMetaData, IProviderIpSet, IPageRequest, IShareMetaData
} from '@jackallabs/jackal.js'
import { IReadyStates } from '@/interfaces'
import { TSelectedWallet } from '@/types/misc.ts'
import { mainnet, testnet } from '@/stores/configs.ts'

import { toast } from 'vue3-toastify'
import { useLocalStore } from './local'
import { DQueryAllProviders, Providers } from '@jackallabs/jackal.js-protos'
import { isFolderMetaData } from '@/helpers/util.ts'

const blockList = [
  "http://jackal5.nkbblocks.com",
  // "https://jackal-storage.jwillette.net"
]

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
  const childSharing = ref<IShareMetaData[]>([])

  const rns = ref<IRnsHandler | null>(null)
  const building = ref<boolean>(false)

  const notificationCount = ref(0)

  async function init(wallet: TSelectedWallet): Promise<void> {
    if (client.value) {
      return
    } else {

      const currentMode = import.meta.env.MODE || "mainnet";

      let details: IClientSetup = {
        ...mainnet,
        selectedWallet: wallet as TWalletExtensionNames
      }

      if (currentMode === "testnet") {
        details = {
          ...testnet,
          selectedWallet: wallet as TWalletExtensionNames
        }
      }

      try {
        client.value = await ClientHandler.connect(details)
      } catch (err: any) {
        console.error('Failed to connect client:', err)
        throw err
      }

      address.value = client.value.getJackalAddress()
      currDir.value = 'Home'

      try {
        rns.value = await client.value.createRnsHandler()
      } catch (err: any) {
        console.error('Failed to create RNS handler:', err)
        throw err
      }

      try {
        storage.value = await client.value.createStorageHandler()
      } catch (err: any) {
        console.error('Failed to create storage handler:', err)
        throw err
      }

      try {
        ready.value.existingKey = await client.value.myPubKeyIsPublished()
      } catch (err: any) {
        console.warn(err)
      }

      try {
        storagePlanStatus.value = await storage.value.planStatus()
        ready.value.storage = storagePlanStatus.value.active
      } catch (err: any) {
        console.warn(err)
      }

      try {
        if (storage.value.readMustConvertStatus()) {
          await storage.value.convert()
        }
      } catch (err: any) {
        console.warn(err)
      }


      loadProviderPool().catch(err => {
        console.warn(err)
      })


    }
  }

  //@ts-ignore
  async function loadProviders() {
    if (!storage.value) {
      return
    }

    if (!client.value) {
      return
    }

    const pr: IPageRequest = {key: Uint8Array.from([0]), offset: 0, limit: 300, countTotal: false, reverse: false}
    const r: DQueryAllProviders = { pagination: pr}

    const allProvidersRes = await client.value.getQueries().storage.allProviders( r )
    const allProviders: Providers[] = allProvidersRes.providers
    const validIPs: IProviderIpSet = {}

    // Create an array of promises
    for (const provider of allProviders) {
      if (blockList.includes(provider.ip)) {
        continue
      }
      const url = `${provider.ip}/version`
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(1000) })
        if (!response.ok) {
          continue
        }
        await response.json()

        validIPs[provider.address] = provider.ip
      } catch (error) { /* swallow it up */ }
    }

    console.log(validIPs)
    await storage.value.loadProviderPool(validIPs)
  }

  async function loadProviderPool() {
    if (!storage.value) {
      return
    }

    const currentMode = import.meta.env.MODE || "mainnet";

    const testnetProviders: IProviderIpSet = {
      // jkl1yvnfpj68wtdxpyfpwa7fgrf8gcdnf6pw9d8jcr: "https://tprov01.jackallabs.io",
      jkl1dkxh55ttzpz873tvay73u8ezwlxdmnlmaknwe6: "https://sequoia.marston.dev",
    }

    const mainnetProviders: IProviderIpSet = {
      jkl1esjprqperjzwspaz6er7azzgqkvsa6n5kljv05: "https://mprov02.jackallabs.io",
      jkl1dht8meprya6jr7w9g9zcp4p98ccxvckufvu4zc: "https://jklstorage1.squirrellogic.com",
      jkl1nfnmjk7k59xc3q7wgtva7xahkg3ltjtgs3le93: "https://jklstorage2.squirrellogic.com",
      jkl1x6ekn8382nlmv04pedzev4hmc6jq8vypcc6fln: "https://jklstorage3.squirrellogic.com",
      jkl1p4ft2z2cl3w70j4ec6e3tgcy2enuuehyjdfefw: "https://jklstorage4.squirrellogic.com",
      jkl1hcrdcd2xr9yfx76rerfj2yyxynpm9je5ht29dn: "https://jklstorage5.squirrellogic.com",
    }

    let initPool: IProviderIpSet = mainnetProviders
    if (currentMode != "mainnet") {
      initPool = testnetProviders
    }

    await storage.value.loadProviderPool(initPool)

    // await loadProviders()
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

  async function upcycle() {
    if (!storage.value) {
      throw new Error("needs storage active to upcycle folder")
    }
    await storage.value.checkAndUpcycle()
    await buildChildren()
  }

  async function buildChildren() {
    if (!storage.value) {
      throw new Error('Storage must be connected first')
    }

    await checkSharing()

    useLocalStore().multiSelected = []
    building.value = true

    const t = toast.loading(`Building ${currDir.value}`)

    if (currDir.value.startsWith('Shared')) {
      console.log("Current DIR!", currDir.value)
      if (currDir.value === 'Shared') {
        await storage.value.loadDirectory({ path: currDir.value })
        const values = await storage.value.readSharing()
        childFolders.value = values as IFolderMetaData[]
        const recent: IFolderMetaData = {
          count: '',
          description: '',
          location: 'recent',
          merkleHex: '',
          metaDataType: 'folder',
          whoAmI: 'Recently Shared With Me'
        }
        childFolders.value.unshift(recent)
        childFiles.value = []
        childSharing.value = []
      } else if (currDir.value === 'Shared/Recently Shared With Me') {
        await storage.value.loadDirectory({ path: 'Shared' })
        const values = await storage.value.readSharing()
        childFolders.value = []
        childFiles.value = []
        childSharing.value = []
        for (const value of values) {
          const loc = (value as IFolderMetaData).whoAmI
          const innerValues = await storage.value.readSharing(loc)
          for (const val of innerValues) {
            if (isFolderMetaData(val)) {
              childFolders.value.push(val)
            } else {
              childSharing.value.push(val)
            }

          }
        }
      } else {
        const parts = currDir.value.split('/')
        childFolders.value = []
        childFiles.value = []
        const values = await storage.value.readSharing(parts[1])
        childSharing.value = values as IShareMetaData[]
      }
    } else {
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
      await storage.value.checkAndInitSharing()

      childFolders.value = storage.value.listChildFolderMetas()
      childFiles.value = storage.value.listChildFileMetas()
      childSharing.value = []
    }
    building.value = false
    toast.remove(t)
  }

  async function checkSharing() {
    if (!storage.value) {
      console.log("can't check sharing without storage connection")
      return
    }

    notificationCount.value = await storage.value.checkNotifications()
  }

  async function processSharing() {
    if (!storage.value) {
      throw new Error('Storage must be connected first')
    }

    await checkSharing()

    if (notificationCount.value > 0) {
      await storage.value.processPendingNotifications()
    }
  }

  async function getStoragePlanInfo() {
    if (!storage.value) {
      throw new Error("Storage is not enabled yet")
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
    childSharing,
    ready,
    storagePlanStatus,
    availableWallets,
    currDir,
    downloadFile,
    isBuilding,
    upcycle,
    notificationCount,
    processSharing,
  }
})
