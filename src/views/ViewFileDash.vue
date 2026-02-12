<script setup lang="ts">

  import { useJackalStore } from '@/stores'
  import { computed, onMounted, onUnmounted, ref } from 'vue'
  import { bytesString, DownloadFile, getMetaUlid, isFileMetaData, isFolderMetaData } from '@/helpers/util.ts'
  import {
    ClientHandler, IBaseMetaData,
    IClientSetup, IFileMetaData, IFolderMetaData
  } from '@jackallabs/jackal.js'
  import { mainnet } from '@/stores/configs.ts'
  import JackalLogo from '@/assets/svg/JackalLogo.vue'
  import Jackie from '@/assets/svg/Jackie.vue'
  import PublicSingleFile from '@/components/PublicViewComponents/PublicSingleFile.vue'
  import PublicModal from '@/components/Modals/PublicModal.vue'
  import XIcon from '@/assets/svg/vault-icons/XIcon.vue'
  import RadioIcon from '@/assets/svg/vault-icons/RadioIcon.vue'
  import { fileSvgList } from '@/helpers/globals.ts'
  import AudioPlayer from '@/components/PublicViewComponents/AudioPlayer.vue'
  import VideoPlayer from '@/components/PublicViewComponents/VideoPlayer.vue'

  const data = ref('')
  const type = ref('')
  const owner = ref('')
  const fileName = ref('')
  const fileSize = ref('')
  const primaryRNSName = ref('')
  const windowWidth = ref(0)
  const childFiles = ref<IFileMetaData[]>([])
  const childFolders = ref<IFolderMetaData[]>([])
  const jackal = useJackalStore()
  const key = ref('')
  const popupMeta = ref<IBaseMetaData|undefined>(undefined)
  const err = ref(false)

  const currentMeta = ref<IBaseMetaData|null>(null)
  const currentUlid = ref('')

  const props = defineProps<{
    modal?: boolean
    meta?: IBaseMetaData
    close?: Function
    parent?: string,
    left: Function,
    right: Function
  }>()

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



  function handleResize() {
    windowWidth.value = window.innerWidth
  }

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })

  onMounted(async () => {

    windowWidth.value = window.innerWidth
    window.addEventListener('resize', handleResize)

    let rns = jackal.rns
    let storage = jackal.storage

    if (!storage || !rns) {
      let details: IClientSetup = {
        ...mainnet,
        selectedWallet: 'mnemonic',
        mnemonic: 'element rich comic else any hunt unique woman monster power brass ice'
      }
      const client = await ClientHandler.connect(details)
      jackal.rns = await client.createRnsHandler()
      rns = jackal.rns
      jackal.storage = await client.createStorageHandler()
      await jackal.storage.upgradeSigner()
      storage = jackal.storage
      console.log("storage is ready!")
    }

    console.log(location.pathname)
    console.log(location.search)

    const urlParams = new URLSearchParams(location.search)
    let paramKey = urlParams.get('k')
    if (paramKey) {
      key.value = paramKey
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

    let ulid = items[1]

    if (props.meta && props.parent) {
      const meta = props.meta
      ulid = getMetaUlid(meta, props.parent, address, storage)
    }


    const downloadOptions = {
      ulid: ulid,
      linkKey: key.value,
      trackers: {
        chunks: [],
        progress: 0
      },
      userAddress: address
    }

    console.log(downloadOptions)
    currentUlid.value = ulid

    try {
      const d = {ulid: ulid, userAddress: address, linkKey : key.value}
      console.log("1", d)
      const meta = await storage.getMetaDataByUlid(d)
      if (meta.metaDataType === 'file') {
        currentMeta.value = meta
        type.value = meta.fileMeta.type
        console.log(type.value)
        fileName.value = meta.fileMeta.name
        fileSize.value = `${bytesString(meta.fileMeta.size)}`
        document.title = `${fileName.value} - Jackal Vault`
        const file = await storage.downloadByUlid(downloadOptions)
        const url = URL.createObjectURL(file)
        data.value = url
      } else if (meta.metaDataType === 'folder') {
        currentMeta.value = meta
        fileName.value = meta.whoAmI
        type.value = 'folder'
        data.value = 'folderdata'
        document.title = `${fileName.value} - Jackal Vault`
        console.log("2", d)
        const contents = await storage.getFolderDetailsByUlid(d)
        console.log(contents)
        const children: IFileMetaData[] = []
        for ( const i in contents.files) {
          const f = contents.files[i]
          children.push(f)
        }
        childFiles.value = children

        const childrenFolders: IFolderMetaData[] = []
        for ( const i in contents.folders) {
          const f = contents.folders[i]
          childrenFolders.push(f)
        }
        childFolders.value = childrenFolders
      }
    } catch (error) {
      console.warn(error)
      err.value = true
    }




  })

  console.log('now viewing file as ', jackal.address)

  function openFileView(meta: IBaseMetaData) {
    if (meta) {
      console.log("Opening ", meta)
      popupMeta.value = meta
    } else {
      console.log("meta seems to be null?")
    }

  }

  function closeFileView() {
    popupMeta.value = undefined
    document.title = `${fileName.value} - Jackal Vault`
  }

  function downloadFile() {
    if (!jackal.storage) {
      throw new Error("cannot download file without storage inited")
    }
    if (currentMeta.value) {
      DownloadFile([currentMeta.value], jackal.storage, owner.value, key.value)
    }
  }

  function downloadFolder() {
    if (!jackal.storage) {
      throw new Error("cannot download file without storage inited")
    }
    console.log(currentMeta.value)
    if (currentMeta.value) {

      const a = []
      for (const childFile of childFiles.value) {
        a.push(childFile)
      }

      DownloadFile(a, jackal.storage, owner.value, key.value)
    }
  }

  function jump(direction: number) {
    const tm = 1
    if (!popupMeta.value) {
      return
    }
    console.log("jump is good!")

    if (isFileMetaData(popupMeta.value)) {
      let i = 0;
      for (const child of childFiles.value) {
        if (child.ulid === popupMeta.value.ulid) {
          let off = i + direction;
          if (off < 0) {
            off = childFiles.value.length - 1
          }
          if (off >= childFiles.value.length) {
            off = 0
          }
          popupMeta.value = undefined
          setTimeout(() => {
            popupMeta.value = childFiles.value[off]
          }, tm)

          return
        }
        i ++
      }

    }

    else if (isFolderMetaData(popupMeta.value)) {
      let i = 0;
      for (const child of childFolders.value) {
        if (child.whoAmI === popupMeta.value.whoAmI) {
          let off = i + direction;
          if (off < 0) {
            off = childFolders.value.length - 1
          }
          if (off >= childFolders.value.length) {
            off = 0
          }
          popupMeta.value = undefined
          setTimeout(() => {
            popupMeta.value = childFolders.value[off]
          }, tm)
          return
        }
        i ++
      }

    }

    console.log("none work")
  }

  function jumpLeft() {
    jump(-1)
  }

  function jumpRight() {
    jump(1)
  }

</script>

<template>
  <PublicModal :meta="popupMeta" :close="closeFileView" :parent="currentUlid" :left="jumpLeft" :right="jumpRight"/>
  <div class="error" v-if="err">
    <JackalLogo />
    Sorry, this file is no longer accessible from the Vault.
  </div>
  <div class="main view" v-else-if="props.meta || !props.modal">
    <div class="topBar mobile" v-if="windowWidth < 760" v-touch:swipe.right="props.left" v-touch:swipe.left="props.right">
      <JackalLogo id="logo" v-if="!props.modal"/>
      <button id="closeButton" @click="props.close" v-else><XIcon /></button>
      <a class="yellow-btn btn" id="signup-button" href="https://www.jackalprotocol.com/jackal-vault" target="_blank">Sign Up</a>
    </div>
    <div class="topBar" v-else>
      <JackalLogo id="logo"  v-if="!props.modal"/>
      <button id="closeButton" @click="props.close" v-else><XIcon /></button>
      <div class="col" id="name" v-if="windowWidth > 760">
        {{ fileName }}
        <span>{{ fileType === 'folder' ? "Folder Name" : "File Name"  }}</span>
      </div>
      <div class="col" id="size" v-if="windowWidth > 900 && fileType !== 'folder'">
        {{ fileSize }}
        <span>File Size</span>
      </div>
      <div class="col" id="owner" v-if="windowWidth > 1050">
        {{ primaryRNSName }}
        <span>Owner Address</span>
      </div>
      <a class="yellow-btn btn float-right" id="signup-button" href="https://www.jackalprotocol.com/jackal-vault" target="_blank">Sign Up</a>
      <button class="btn" @click="downloadFolder" v-if="fileType === 'folder'">Download All</button>
      <button class="btn" @click="downloadFile" v-else>Download</button>
    </div>
    <div class="file_view" v-touch:swipe.right="props.left" v-touch:swipe.left="props.right">
      <div id="leftMove" @click="props.left" v-if="fileType !== 'folder' && props.modal">{{ '<' }}</div>
      <div id="rightMove" @click="props.right" v-if="fileType !== 'folder' && props.modal">{{ '>' }}</div>
      <img :src="data" v-if="fileType==='image'" alt="Shared Image stored on Jackal" />
      <iframe :src="data" v-else-if="fileType==='pdf'" />
      <div class="iconView" v-else-if="fileType==='audio'">
        <RadioIcon />
        <span class="center bold">{{ fileName }}</span>
        <span class="center darkened">{{ fileSize }}</span>
        <AudioPlayer :src="data" :type="type" />
      </div>
      <VideoPlayer v-else-if="fileType==='video'" :src="data" :type="type" />
      <div class="folderview" v-else-if="fileType==='folder'">
        <h1>{{ fileName }}</h1>
        <hr />
        <div class="scrolling">
          <PublicSingleFile v-for="(child, index) in childFolders"
                            :meta="child"
                            :is-line="false"
                            :key="index"
                            :owner="owner"
                            :linkKey="key" @click="openFileView(child)"/>
          <PublicSingleFile v-for="(child, index) in childFiles"
                            :meta="child"
                            :is-line="false"
                            :key="index"
                            :owner="owner"
                            :linkKey="key" @click="openFileView(child)"/>
        </div>


      </div>
      <div v-else class="iconView">
        <component
          class="cream"
          :is="
        fileSvgList[fileType.split('/')[1]] ||
        fileSvgList['fallback']
      "
        />
        <span class="center bold">{{ fileName }}</span>
        <span class="center darkened">{{ fileSize }}</span>
        <button id="downloadFileIcon" class="yellow-btn" @click="downloadFile">Download</button>
      </div>



    </div>
    <div class="bottomBar mobile-bottom" v-if="windowWidth < 760 && fileType === 'folder'">
      <Jackie />
      <button class="btn" @click="downloadFolder">Download All</button>
    </div>
    <div class="bottomBar" v-else-if="windowWidth > 760">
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
      <button class="btn float-right" @click="downloadFile">Download</button>
    </div>
  </div>


</template>

<style lang="scss">
  html {
    max-height: 100dvh;
    overflow: hidden;
    background-color: var(--clr-off-black) !important;
  }

  .file_view {
    display: flex;
    justify-content: center;
    align-items: center;
    max-height: 100%;
    max-width: 100vw;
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
    height: 100dvh;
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
    padding-left: 1rem;
    padding-right: 1rem;
    z-index: 10;
  }



  .bottomBar {
    background-color: var(--clr-off-black);
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 10;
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

  .single-file-public {
    display: grid;
    gap: 10px;
    grid-template-columns: 36px 1fr 30px;
    align-items: center;
    cursor: pointer;
  }

  .single-file-public:hover,
  .single-file-active {
    background: var(--clr-off-cream-dark);
  }

  #logo {
    height: 2.5rem;
    width: auto;
  }

  .row {
    display: inline-flex;
    flex-direction: row;
    justify-content: flex-start;
    gap: 1rem;
    padding: 0 2rem;
  }
  .btn, .yellow-btn {
    color: var(--clr-off-black)
  }


  .btn {
    background-color: var(--clr-cream);
    padding: 0.75rem 1rem;
  }

  #closeButton {
    padding: 0.75rem 1rem;
  }

  #closeButton:hover {
    padding: calc(0.75rem - 2px) calc(1rem - 2px);
  }

  #closeButton:hover > svg {
    height: 40px;
    width: 40px;
  }

  #signup-button {
    padding: 0.75rem 1rem;
    color: var(--clr-off-black);
    background-color: var(--clr-yellow);
  }

  .mobile {
    display: flex;
    justify-content: space-between;
    flex-direction: row;
  }

  .mobile-bottom {
    display: flex;
    justify-content: space-between;
    padding: 0 2rem;
    flex-direction: row;
  }

  .center {
    text-align: center;
  }

  .topBar > a,  .topBar > a:visited,  .topBar > a:active, .topBar > a:hover {
    color: var(--clr-off-black);
    text-decoration: none;
  }

  h1 {
    font-size: 1rem;
  }

  .float-right {
    margin-left: auto;
  }

  .iconView {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.3rem;
  }

  .iconView > audio, .iconView > #downloadFileIcon {
    margin-top: 1rem;
  }

  .iconView > svg {
    min-width: 100px;
    min-height: 100px;
  }

  .cream > * > *, .cream > * {
    fill: var(--clr-cream);
  }

  #downloadFileIcon {
    padding: 0.5rem 1.5rem;
  }

  .darkened {
    opacity: 50%;
  }

  .scrolling {
    overflow-y: scroll;
    max-height: 100%;
    padding-bottom: 4rem;
    box-sizing: border-box;
  }

  #signup-button:hover {
    background-color: var(--clr-off-cream-dark) !important;
  }

  #leftMove, #rightMove {
    position: absolute;
    width: min-content;
    height: min-content;
    z-index: 10;
    padding: 8px;
    cursor: pointer;
    color: var(--clr-off-black);
    background-color: var(--clr-yellow);
    top: 50%;
    display: none;
  }

  #leftMove:hover, #rightMove:hover {
    background-color: var(--clr-off-black);
    color: var(--clr-yellow);
  }

  #leftMove {
    left: 2rem;
  }

  #rightMove {
    right: 2rem;
  }

  .error {
    display: flex;
    flex-direction: column;
    background-color: var(--clr-off-black);
    height: 100dvh;
    width: 100dvw;
    color: var(--clr-cream);
    justify-content: center;
    align-items: center;
    gap: 1rem;
  }

  @media (min-width: 550px) {
    #logo {
      margin-right: calc(79px - 2.5rem);
      height: 52px;
    }

    #leftMove, #rightMove {
      display: block;
    }
  }

  @media (min-width: 425px) {
    .topBar {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }

</style>
