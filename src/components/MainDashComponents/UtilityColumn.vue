<template>
  <div class="utility">
    <div v-if="local.multiSelected.length == 0" class="wrapper">
      <div class="top">
        <div class="thumbnail-holder">
          <!--          <img style="max-width: 256px; max-height: 256px" :src="getThumbnail()" />-->
        </div>
        <p id="util-filename">Nothing Selected</p>
        <p>Select file for info</p>
      </div>
      <div class="action-panel">
        <div class="btn" @click="download" disabled>
          Download
          <DownloadIcon />
        </div>
        <div class="btn" @click="view" disabled>
          View
          <ExternalLinkIcon />
        </div>
        <div class="btn" @click="share" disabled>
          Share
          <SharedWithMeIcon />
        </div>
        <div class="btn" @click="rename" disabled>
          Rename
          <RenameIcon />
        </div>
        <div class="btn" @click="organize" disabled>
          Organize
          <OrganizeIcon />
        </div>
        <div class="btn red-btn" @click="deleteFile" disabled>
          Delete
          <DeleteIcon />
        </div>
      </div>
    </div>

    <div v-else class="wrapper">
      <div class="top">
        <div class="thumbnail-holder">
          <img
            v-if="local.multiSelected.length == 1 && thumb !== ''"
            style="max-width: 256px; max-height: 256px"
            :src="thumb"
            alt="Thumbnail"
          />
          <FolderIcon
            v-else-if="isFolder()"
            style="
              width: 256px;
              height: auto;
              max-width: 256px;
              max-height: 256px;
            "
          />
          <ThumbnailIcon v-else style="max-width: 256px; max-height: 256px" />
        </div>
        <p id="util-filename">{{ getFileName() }}</p>
        <p v-if="getFileSize() > 0">
          File size: {{ bytesString(getFileSize()) }}
        </p>
        <p v-else></p>
      </div>
      <div class="action-panel" v-if="somethingSelected === 'file'">
        <div
          :class="isFolder() ? 'btn disabled' : 'btn'"
          @click="isFolder() ? null : download()"
        >
          Download
          <DownloadIcon />
        </div>
        <div class="btn" @click="view">
          View
          <ExternalLinkIcon />
        </div>
        <div class="btn" @click="share">
          Share
          <SharedWithMeIcon />
        </div>
        <div class="btn" @click="rename" :class="{ disabled: multisDisabled }">
          Rename
          <RenameIcon />
        </div>
        <div
          class="btn"
          @click="organize"
          :class="{ disabled: multisDisabled }"
        >
          Organize
          <OrganizeIcon />
        </div>
        <div class="btn red-btn" @click="deleteFile">
          Delete
          <DeleteIcon />
        </div>
      </div>
      <div class="action-panel" v-else>
        <div class="btn" @click="download">
          Download
          <DownloadIcon />
        </div>
        <div class="btn" @click="view">
          View
          <ExternalLinkIcon />
        </div>
        <div class="btn" @click="clone">
          Copy to my vault
          <CopyIcon />
        </div>
        <div class="btn red-btn" @click="deleteFile">
          Delete
          <DeleteIcon />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/vault-icons/FolderIcon.vue'
  import DownloadIcon from '@/assets/svg/vault-icons/DownloadIcon.vue'
  import RenameIcon from '@/assets/svg/vault-icons/RenameIcon.vue'
  import OrganizeIcon from '@/assets/svg/vault-icons/OrganizeIcon.vue'
  import DeleteIcon from '@/assets/svg/vault-icons/DeleteIcon.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { toast } from 'vue3-toastify'
  import {
    bytesString,
    DownloadFile,
    getMetaName,
    getMetaSize,
    isFileMetaData,
    isShareMetaData
  } from '@/helpers/util.ts'
  import ThumbnailIcon from '@/assets/svg/vault-icons/ThumbnailIcon.vue'
  import { computed, ref, watch } from 'vue'
  import CopyIcon from '@/assets/svg/vault-icons/CopyIcon.vue'
  import router from '@/router'
  import ExternalLinkIcon from '@/assets/svg/vault-icons/ExternalLinkIcon.vue'
  import SharedWithMeIcon from '@/assets/svg/vault-icons/SharedWithMeIcon.vue'

  const jackal = useJackalStore()
  const local = useLocalStore()

  let somethingSelected = computed(() => {
    return local.readSomethingSelected()
  })

  const multisDisabled = computed(() => {
    return local.multiSelected.length > 1
  })

  const thumb = ref('')

  function getFileName(): string {
    if (local.multiSelected.length == 0) {
      return 'N/A'
    }

    if (local.multiSelected.length == 1) {
      return getMetaName(local.multiSelected[0])
    }

    const fileNames = local.multiSelected
      .map((file) => getMetaName(file))
      .join(', ')
    const cappedFileNames =
      fileNames.length > 30 ? fileNames.slice(0, 30) + '...' : fileNames

    return cappedFileNames
  }

  function getFileSize(): number {
    if (local.multiSelected.length == 0) {
      return 0
    }
    if (local.multiSelected.length == 1) {
      return getMetaSize(local.multiSelected[0])
    }

    const totalSize = local.multiSelected.reduce(
      (acc, file) => acc + getMetaSize(file),
      0
    )

    return totalSize
  }

  async function getThumbnail(): Promise<string> {
    if (local.multiSelected.length === 1) {
      const one = local.multiSelected[0]
      if (isFileMetaData(one)) {
        const thumb = one.thumbnail
        return thumb
      } else if (isShareMetaData(one)) {
        const value = await jackal.storage?.loadThumbnail({
          userAddress: one.owner,
          ulid: one.pointsTo
        })
        return value || ''
      }
    }
    return ''
  }

  function isFolder(): boolean {
    if (local.multiSelected.length == 1) {
      if (isFileMetaData(local.multiSelected[0])) {
        return false
      }
      return true
    }
    return false
  }

  async function organize() {
    if (local.multiSelected.length == 0) {
      toast('Can\'t organize "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.modalOpen = 5
  }

  async function share() {
    if (local.multiSelected.length == 0) {
      toast('Can\'t share "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.modalOpen = 4
  }

  async function download() {
    if (local.multiSelected.length == 0) {
      toast('Can\'t download "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    await DownloadFile(
      local.multiSelected,
      jackal.storage,
      jackal.address
    ).catch(() => {
      local.modalOpen = 6 // open download failed modal
    })
  }

  async function view() {
    if (local.multiSelected.length == 0) {
      toast('Can\'t view "nothing"')
      return
    }
    if (local.multiSelected.length > 1) {
      toast("Can't view more than one file at a time")
      return
    }

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    const f: any = local.multiSelected[0]

    if (isFolder()) {
      const path = `${jackal.currDir}/${f.whoAmI}`
      jackal.currDir = path
      await toast.promise(jackal.buildChildren(), {
        error: `Can't load ${path}`
      })
    } else {
      let ulid = ''
      if (isFileMetaData(f)) {
        ulid = f.ulid
      } else if (isShareMetaData(f)) {
        ulid = f.ulid
      }

      await router.push(`/v/${jackal.address}/${ulid}`)
      // window.open(`/v/${jackal.address}/${ulid}`, '_blank')
    }
  }

  async function deleteFile() {
    if (local.multiSelected.length == 0) {
      toast('Can\'t delete "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.modalOpen = 1
  }

  async function rename() {
    if (local.multiSelected.length == 0) {
      toast('Can\'t rename "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.nameInput = getMetaName(local.multiSelected[0])

    local.modalOpen = 3
  }

  async function clone() {
    if (local.multiSelected.length === 0) {
      toast('Can\'t clone "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.modalOpen = 7
  }

  watch(
    () => local.multiSelected,
    () => {
      console.log('thumb')
      getThumbnail()
        .then((t) => {
          thumb.value = t
        })
        .catch(() => {
          thumb.value = ''
        })
    },
    { deep: true }
  )
</script>

<style lang="scss">
  .utility {
    height: 100dvh;
    background-color: var(--clr-off-cream-light);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 1rem;
    overflow-y: scroll;
  }
  .utility .wrapper {
    height: min-content;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
  }

  .utility .wrapper .top {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .action-panel {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-bottom: 3rem;
    gap: 1rem;
  }
  .action-panel .btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 200px;
    padding: 10px;
    background: var(--clr-cream);
    font-size: 1rem;
  }

  #util-filename {
    max-width: 280px;
    word-wrap: break-word;
    text-align: center;
  }

  .thumbnail-holder {
    min-height: 256px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .disabled {
    pointer-events: none;
    opacity: 0.5;
  }
</style>
