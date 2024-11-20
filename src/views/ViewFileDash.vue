<script setup lang="ts">

  import { useJackalStore } from '@/stores'
  import { computed, onMounted, ref } from 'vue'
  import { bytesString} from '@/helpers/util.ts'
  import {
    ClientHandler,
    IClientSetup, IFileMetaData
  } from '@jackallabs/jackal.js'
  import DownloadIcon from '@/assets/svg/vault-icons/DownloadIcon.vue'
  import { mainnet } from '@/stores/configs.ts'
  import JackalLogo from '@/assets/svg/JackalLogo.vue'
  import Jackie from '@/assets/svg/Jackie.vue'
  import PublicSingleFile from '@/components/PublicViewComponents/PublicSingleFile.vue'

  const data = ref('')
  const type = ref('')
  const owner = ref('')
  const fileName = ref('')
  const fileSize = ref('')
  const primaryRNSName = ref('')
  const windowWidth = ref(0)
  const childFiles = ref<IFileMetaData[]>([])
  const jackal = useJackalStore()

  const fileType = computed(() => {
    if (type.value.startsWith('image')) {
      return 'image'
    } else if (type.value === 'application/pdf') {
      return 'pdf'
    } else if (type.value.startsWith('audio')) {
      return 'audio'
    } else if (type.value.startsWith('video')) {
      return 'video'
    }

    return type.value
  })

  onMounted(async () => {
    windowWidth.value = window.innerWidth
    window.addEventListener('resize', () => {
      windowWidth.value = window.innerWidth
    })

    let rns = jackal.rns
    let storage = jackal.storage
    if (!storage || !rns) {
      let details: IClientSetup = {
        ...mainnet,
        selectedWallet: 'mnemonic',
        mnemonic: 'element rich comic else any hunt unique woman monster power brass ice'
      }
      const client = await ClientHandler.connect(details)
      rns = await client.createRnsHandler()
      storage = await client.createStorageHandler()
      await storage.upgradeSigner()
    }

    console.log(location.pathname)
    console.log(location.search)

    const urlParams = new URLSearchParams(location.search)
    let key = undefined
    let paramKey = urlParams.get('k')
    if (paramKey) {
      key = paramKey
    }

    const path = decodeURI(location.pathname).substring(3)

    console.log(path)

    const items = path.split('/')
    const address = items[0]
    owner.value = address

    primaryRNSName.value = address
    try {
      const primaryRNS = await rns.getPrimaryName(address)
      if (primaryRNS) {
        primaryRNSName.value = `${primaryRNS.name}.${primaryRNS.tld}`
      }
    } catch (e) {
      console.warn(e)
    }

    const ulid = items[1]

    const downloadOptions = {
      ulid: ulid,
      linkKey: key,
      trackers: {
        chunks: [],
        progress: 0
      },
      userAddress: address
    }

    console.log(downloadOptions)

    const d = {ulid: ulid, userAddress: address, linkKey : key}
    console.log("1", d)
    const meta = await storage.getMetaDataByUlid(d)
    if (meta.metaDataType === 'file') {
      type.value = meta.fileMeta.type
      console.log(type.value)
      fileName.value = meta.fileMeta.name
      fileSize.value = `${bytesString(meta.fileMeta.size)}`

      const file = await storage.downloadByUlid(downloadOptions)
      const url = URL.createObjectURL(file)
      data.value = url
    } else if (meta.metaDataType === 'folder') {
      fileName.value = meta.whoAmI
      type.value = 'folder'
      data.value = 'folderdata'

      console.log("2", d)
      const contents = await storage.getFolderDetailsByUlid(d)
      console.log(contents)

      const children: IFileMetaData[] = []
      for ( const i in contents.files) {
        const f = contents.files[i]
        children.push(f)
      }
      childFiles.value = children
    }

  })

  console.log('now viewing file as ', jackal.address)

</script>

<template>
  <div class="main view">
    <div class="topBar">
      <JackalLogo id="logo" />
      <div class="col" id="name" v-if="windowWidth > 550">
        {{ fileName }}
        <span>File Name</span>
      </div>
      <div class="col" id="size" v-if="windowWidth > 780 && fileType !== 'folder'">
        {{ fileSize }}
        <span>File Size</span>
      </div>
      <div class="col" id="owner" v-if="windowWidth > 780">
        {{ primaryRNSName }}
        <span>Owner Address</span>
      </div>
    </div>
    <div class="file_view">
      <img :src="data" v-if="fileType==='image'" alt="Shared Image stored on Jackal" />
      <iframe :src="data" v-else-if="fileType==='pdf'" />
      <audio controls v-else-if="fileType==='audio'">
        <source :src="data" :type="type">
      </audio>
      <video controls v-else-if="fileType==='video'">
        <source :src="data" :type="type">
      </video>
      <div class="folderview" v-else-if="fileType==='folder'">
        <h1>{{ fileName }}</h1>
        <hr />
        <div>
          <PublicSingleFile v-for="(child, index) in childFiles" :meta="child" :is-line="false" :key="index"/>
        </div>


      </div>
      <button id="downloadFile" v-else>
        <DownloadIcon />
      </button>
    </div>
    <div class="bottomBar" v-if="windowWidth < 550 && fileType === 'folder' || windowWidth > 550">
      <Jackie />
    </div>
    <div class="bottomBar row" v-else>
      <div class="col" id="name">
        {{ fileName }}
        <span>File Name</span>
      </div>
      <div class="col" id="size" >
        {{ fileSize }}
        <span>File Size</span>
      </div>
    </div>
  </div>


</template>

<style lang="scss">
  html {
    max-height: 100vh;
    overflow: hidden;
    background-color: var(--clr-off-black) !important;
  }

  .file_view {
    display: flex;
    justify-content: center;
    align-items: center;
    max-height: 100%;
    max-width: 100%;
    min-height: 0;
    min-width: 0;
  }

  .file_view > * {
    object-fit: contain;
    max-height: 100%;
    max-width: 100%;
    height: 100%;
    width: 100%;
  }


  .view {
    margin: 0 auto;
    height: 100vh;
    overflow: hidden;
    background-color: var(--clr-off-black-light) !important;
    color: var(--clr-cream);
    display: grid;
    grid-template-rows: 90px 1fr 90px;
    grid-template-columns: 1fr;


  }

  .col {
    display: inline-flex;
    flex-direction: column;
    font-weight: bold;
  }

  .col > span {
    opacity: 50%;
    font-weight: normal;
  }

  #downloadFile {
    width: 6rem;
    height: 6rem;
  }

  #downloadFile > * {
    width: 5rem;
    height: 5rem;
  }


  .topBar {
    background-color: var(--clr-off-black);
    display: inline-flex;
    flex-direction: row;
    gap: 2.5rem;
    align-items: center;
    padding-left: 2rem;
  }



  .bottomBar {
    background-color: var(--clr-off-black);
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .folderview {
    width: 100%;
    height: 100%;
    background-color: var(--clr-cream);
    color: var(--clr-off-black);
    padding: 1rem 2rem;
    box-sizing: border-box;
  }

  .folderview > h1 {
    margin: 0;
  }

  .single-file, .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 30px 1fr 30px;
    align-items: center;
    cursor: pointer;
  }

  .single-file:hover,
  .single-file-active {
    background: var(--clr-off-cream-dark);
  }

  #logo {
    height: 2.5rem;
    width: min-content;
  }

  .row {
    display: inline-flex;
    flex-direction: row;
    justify-content: flex-start;
    gap: 1rem;
    padding-left: 2rem;
  }

  @media (min-width: 550px) {
    #logo {
      margin-right: calc(79px - 2.5rem);
      height: 52px;
    }

    .topBar {
      padding-left: 79px;
    }
  }

</style>
