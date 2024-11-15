

<script setup lang="ts">

  import { useJackalStore } from '@/stores'
  import { computed, onMounted, ref } from 'vue'
  import { bytesString, isFileMetaData, isFolderMetaData } from '@/helpers/util.ts'
  import {
    ClientHandler,
    IClientSetup,
  } from '@jackallabs/jackal.js'
  import DownloadIcon from '@/assets/svg/vault-icons/DownloadIcon.vue'
  import RunningOnJackal from '@/assets/svg/RunningOnJackal.vue'
  import IdenticonIcon from '@/components/IdenticonIcon.vue'
  import { mainnet } from '@/stores/configs.ts'

  const data = ref('')
  const type = ref('')
  const owner = ref('')
  const fileName = ref('')
  const fileSize = ref('')
  const primaryRNSName = ref('')
  const jackal = useJackalStore()

  const fileType = computed(() => {
    if (type.value.startsWith("image")) {
      return "image"
    } else if (type.value === 'application/pdf') {
      return "pdf"
    } else if (type.value.startsWith('audio')) {
      return "audio"
    }else if (type.value.startsWith('video')) {
      return "video"
    }

    return type.value
  })

  onMounted(async () => {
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
    }

    console.log(location.pathname)
    console.log(location.search)

    const urlParams = new URLSearchParams(location.search);
    let key = undefined
    let paramKey = urlParams.get('k');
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
        progress: 0,
      },
      userAddress: address
    }

    console.log(downloadOptions)

    const meta = await storage.getMetaDataFromUlid(ulid, address, key)
    if (isFileMetaData(meta)) {
      type.value = meta.fileMeta.type
      console.log(type.value)
      fileName.value = meta.fileMeta.name
      fileSize.value = `${bytesString(meta.fileMeta.size)}`

      const file = await storage.downloadByUlid(downloadOptions)
      const url = URL.createObjectURL(file)
      data.value = url
    } else if (isFolderMetaData(meta)) {
      fileName.value = meta.whoAmI
      type.value = 'folder'
      data.value = 'folderdata'
    }




  })

  console.log("now viewing file as ", jackal.address)

</script>

<template>
  <div v-if="fileName" class="main view">
    <div class="file_view">
      <img :src="data" v-if="fileType==='image'" alt="Shared Image stored on Jackal"/>
      <iframe :src="data" v-else-if="fileType==='pdf'" />
      <audio controls v-else-if="fileType==='audio'" >
        <source :src="data" :type="type" >
      </audio>
      <video controls v-else-if="fileType==='video'" >
        <source :src="data" :type="type" >
      </video>
      <div v-else-if="fileType==='folder'" >
        <h1>Folder: {{ fileName }}</h1>
      </div>
      <button id="downloadFile" v-else>
        <DownloadIcon />
      </button>
    </div>
      <div class="col"  id="user">
        <IdenticonIcon :name="owner" />
        {{ primaryRNSName }}
      </div>
      <div class="col"  id="owner">
        {{ owner }}
        <span>Owner Address</span>
      </div>
      <div class="col" id="name">
        {{ fileName }}
        <span>File Name</span>
      </div>
      <div class="col"  id="size">
        {{ fileSize }}
        <span>File Size</span>
      </div>
    <RunningOnJackal id="key"/>

  </div>
  <div v-else>Loading...</div>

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
    grid-area: viewer;
  }

  .file_view > * {
    object-fit: contain;
    max-height: 100%;
    max-width: 100%;
  }

  #user {
    display: inline-flex;
    flex-direction: row;
    grid-area: user;
  }
  #user > .identicon, #user > .identicon > svg {
    width: 3rem !important;
    height: 3rem;
  }
  #owner {
    grid-area: owner;
  }
  #name {
    grid-area: name;
  }
  #size {
    grid-area: fileSize;
  }
  #key {
    grid-area: key;
    width: 4rem;
    justify-self: end;
  }

  .view {
    margin: 0 auto;
    height: 100vh;
    overflow: hidden;
    background-color: var(--clr-off-black) !important;
    color: var(--clr-cream);
    display: grid;
    grid-template-columns: 20vw 1fr 1fr 1fr 20vw !important;
    grid-template-rows: 10vh calc(60vh - 1rem) 1rem 1fr 2fr 10vh;
    grid-template-areas:
      ". . . . ."
      ". viewer viewer viewer ."
      ". . . . ."
      ". user name key ."
      ". owner fileSize key ."
      ". . . . .";

  }

  .col {
    display: inline-flex;
    flex-direction: column;
  }

  .col >span {
    opacity: 50%;
  }

  #downloadFile {
    width: 6rem;
    height: 6rem;
  }

  #downloadFile > * {
    width: 5rem;
    height: 5rem;
  }

</style>
