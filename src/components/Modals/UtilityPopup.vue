<template>
  <div v-if="local.modalOpen > 0" class="modal-background">
    <div class="modal">
      <button id="closebtn" @click="close"><XIcon /></button>

      <div>
        <div id="modal-delete" v-if="local.modalOpen == 1">
          <DeleteIcon id="delete-icon" />
          <p>
            Are you sure you want to delete
            <span class="bold">{{ getSelectedName() }}</span
            >?
          </p>
          <div class="buttons">
            <button class="btn" @click="close">Cancel</button>
            <button @click="confirmDelete" class="btn red-btn">Delete</button>
          </div>
        </div>

        <div class="modal-input" v-if="local.modalOpen == 2">
          <input v-model="local.nameInput" placeholder="Folder Name" />
          <div class="buttons">
            <button class="btn" @click="close">Cancel</button>
            <button @click="addFolder" class="btn">Create Folder</button>
          </div>
        </div>

        <div class="modal-input" v-if="local.modalOpen == 3">
          <input v-model="local.nameInput" placeholder="New Name" />
          <div class="buttons">
            <button class="btn" @click="close">Cancel</button>
            <button @click="renameFile" class="btn">Rename</button>
          </div>
        </div>

        <div class="modal-input" v-if="local.modalOpen == 4">
          <span id="share-title"
            >Share <span class="bold">{{ getSelectedName() }}</span></span
          >
          <div id="share-bar-container">
            <input
              v-model="local.nameInput"
              placeholder="Enter a Jackal address to share with"
            />
            <button @click="shareFile" class="btn">Share</button>
          </div>
          <div id="share-address-container">
            <ul>
              <li v-for="(share, index) in sharedTo" :key="index">
                {{ share }}
              </li>
            </ul>
          </div>
          <div id="share-link-container">
            <button v-if="shareLink" @click="makeShareLink" class="btn big-btn">
              Regenerate View Only Link
            </button>
            <button v-else @click="makeShareLink" class="btn big-btn">
              Generate View Only Link
            </button>
            <span class="bold" v-if="shareLink">Shared Link</span>
            <a
              class="sharelink"
              v-if="shareLink"
              target="_blank"
              :href="baseLink + '/v/' + jackal.address + '/' + shareLink"
              >{{ baseLink }}/v/{{ jackal.address }}/{{ shareLink }}</a
            >
          </div>
          <div class="buttons left mt">
            <button class="btn" @click="close">Go Back</button>
          </div>
        </div>

        <div class="modal-input" v-if="local.modalOpen == 5">
          <span class="left-text"
            >Move <span class="bold">{{ getSelectedName() }}</span> to...</span
          >
          <div class="mid-section">
            <FileTreeFolder :path="`Home`" :name="`Home`" :invert="true" />
          </div>
          <div class="buttons">
            <button class="btn" @click="close">Cancel</button>
            <button @click="moveFile" class="btn">Move</button>
            <!--            <button @click="renameFile" class="btn">Copy</button>-->
          </div>
        </div>

        <div class="modal-input" v-if="local.modalOpen == 6">
          <span>Don't Panic</span>
          <span
            >This file isn't accessible from the Vault right now, it is likely
            still being migrated from Jackal v3 to the new and improved Jackal
            v4 system. Please check back later.</span
          >
          <div class="buttons">
            <button class="btn" @click="close">Okay</button>
          </div>
        </div>

        <div class="modal-input" v-if="local.modalOpen == 7">
          <span class="left-text"
            >Clone <span class="bold">{{ getSelectedName() }}</span> to...</span
          >
          <div class="mid-section">
            <FileTreeFolder :path="`Home`" :name="`Home`" :invert="true" />
          </div>
          <div class="buttons">
            <button class="btn" @click="close">Cancel</button>
            <button @click="cloneFile" class="btn">Clone</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore, useLocalStore } from '@/stores'
  import { toast } from 'vue3-toastify'
  import DeleteIcon from '@/assets/svg/vault-icons/DeleteIcon.vue'
  import XIcon from '@/assets/svg/vault-icons/XIcon.vue'
  import { join } from 'path'
  import FileTreeFolder from '@/components/MainDashComponents/FileTreeFolder.vue'
  import {
    getMetaName,
    isFileMetaData,
    isFolderMetaData
  } from '@/helpers/util.ts'
  import { IShareMetaData } from '@jackallabs/jackal.js'
  import { onMounted, Ref, ref, watch } from 'vue'
  import { bech32 } from '@jackallabs/bech32'

  const local = useLocalStore()
  const jackal = useJackalStore()

  const shareLink = ref('')
  const baseLink = ref('https://vault.jackalprotocol.com')

  const sharedTo: Ref<string[]> = ref([])

  watch(
    () => local.modalOpen,
    (newValue: number, oldValue: number) => {
      if (newValue === 4 && oldValue !== 4) {
        updateShareDetails()
      }
    }
  )

  onMounted(() => {
    baseLink.value = location.origin
  })

  function close() {
    local.nameInput = ''
    local.closeModal()
  }

  function getSelectedName(): string {
    if (local.multiSelected.length == 0) {
      return ''
    }

    if (local.multiSelected.length == 1) {
      return getMetaName(local.multiSelected[0])
    }

    const fileNames = local.multiSelected
      .map((file) => getMetaName(file))
      .join(', ')
    return fileNames.length > 30 ? fileNames.slice(0, 30) + '...' : fileNames
  }

  async function addFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    const n = local.nameInput
    close()

    await toast.promise(jackal.storage.createFolders({ names: n }), {
      pending: `Creating ${n}`,
      success: `Created ${n}`,
      error: `Failed to create ${n}`
    })
    await jackal.buildChildren()
  }

  async function renameFile() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    const n = local.nameInput
    close()

    if (local.multiSelected.length != 1) {
      throw new Error("Can't rename multiple things")
    }

    const nm = getMetaName(local.multiSelected[0])

    await toast.promise(
      jackal.storage.moveRenameResource({ start: nm, finish: n }),
      {
        pending: `Renaming ${nm}`,
        success: `Renamed to ${n}`,
        error: `Failed to rename ${nm}`
      }
    )

    await jackal.buildChildren()
  }

  async function moveFile() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    if (local.multiSelected.length != 1) {
      throw new Error("Can't move multiple things")
    }
    const moveTo = local.selectedFolder

    if (moveTo == jackal.currDir) {
      toast.warning("It's already in this folder")
      throw new Error("It's already in this folder")
    }

    if (moveTo == '') {
      toast.warning('Please select a folder')
      throw new Error('Please select a folder')
    }

    const nm = getMetaName(local.multiSelected[0])
    close()

    const nn = join(moveTo, nm)

    if (`${jackal.currDir}/${nm}` === moveTo) {
      toast.warning('Please select a different folder')
      throw new Error('cant move a folder into its own')
    }

    await toast.promise(
      jackal.storage.moveRenameResource({ start: nm, finish: nn }),
      {
        pending: `Moving ${nm} to ${moveTo}`,
        error: 'Failed to move file(s)',
        success: 'Moved file!'
      }
    )

    jackal.currDir = moveTo
    await jackal.buildChildren()
  }

  async function cloneFile() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    const moveTo = local.selectedFolder

    if (moveTo == jackal.currDir) {
      throw new Error("It's already in this folder")
    }

    close()

    await toast.promise(
      jackal.storage.cloneShares({
        destination: moveTo,
        targets: local.multiSelected as IShareMetaData[]
      }),
      {
        pending: `Cloning file(s) to ${moveTo}`,
        error: 'Failed to clone file(s)',
        success: 'Cloned file(s)!'
      }
    )

    jackal.currDir = moveTo
    await jackal.buildChildren()
  }

  async function shareFile() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    if (local.multiSelected.length == 0) {
      throw new Error('Cannot share "nothing"')
    }

    if (local.multiSelected.length != 1) {
      throw new Error("Can't share multiple things")
    }

    const n = local.nameInput

    const paths = local.multiSelected.map((file) =>
      join(jackal.currDir, getMetaName(file))
    )

    console.log('share paths: ', paths)

    await toast.promise(
      jackal.storage.shareDirect({
        paths: paths,
        receiver: n
      }),
      {
        pending: 'Sharing files...',
        error: 'Could not share files',
        success: 'Files have been shared!'
      }
    )

    local.nameInput = ''

    setTimeout(() => {
      updateShareDetails()
    }, 250)
  }

  async function updateShareDetails() {
    sharedTo.value = []
    shareLink.value = ''

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    if (local.multiSelected.length == 0) {
      throw new Error('Cannot share "nothing"')
    }

    if (local.multiSelected.length != 1) {
      throw new Error("Can't share multiple things")
    }

    const p = join(jackal.currDir, getMetaName(local.multiSelected[0]))

    const shares = await jackal.storage.checkSharedTo(p)

    console.log(shares)
    const addresses = []
    for (const share of shares) {
      if (share.startsWith('jkl')) {
        addresses.push(share)
      } else {
        const l = local.multiSelected[0]
        if (isFileMetaData(l)) {
          const u = l.ulid
          shareLink.value = `${u}?k=${share}`
        } else if (isFolderMetaData(l)) {
          const ulid = jackal.storage.findUlid(p)
          console.log('ULID:', ulid)
          shareLink.value = `${ulid}?k=${share}`
        }
      }
    }

    sharedTo.value = []
    for (const address of addresses) {
      if (jackal.rns) {
        try {
          const r = await jackal.rns.getPrimaryName(address)
          sharedTo.value.push(`${r.name}.${r.tld}`)
        } catch (err) {
          sharedTo.value.push(address)
        }
      } else {
        sharedTo.value.push(address)
      }
    }
  }

  async function makeShareLink() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    if (local.multiSelected.length == 0) {
      throw new Error('Cannot share "nothing"')
    }

    if (local.multiSelected.length != 1) {
      throw new Error("Can't share multiple things")
    }

    const path = join(jackal.currDir, getMetaName(local.multiSelected[0]))

    console.log('share paths: ', path)

    await toast.promise(
      jackal.storage.shareLink({
        paths: path
      }),
      {
        pending: 'Making shareable link...',
        error: 'Could not share files',
        success: 'Files have been shared!'
      }
    )

    setTimeout(() => {
      updateShareDetails()
    }, 250)
  }

  async function confirmDelete() {
    close()
    if (local.multiSelected.length == 0) {
      toast('Can\'t download "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    const paths = local.multiSelected.map((file) => getMetaName(file))

    toast
      .promise(jackal.storage?.deleteTargets({ targets: paths }), {
        pending: 'Deleting file...',
        error: 'Could not delete file',
        success: 'Deleted file!'
      })
      .then(() => {
        toast.promise(jackal.buildChildren(), {
          pending: 'Rebuilding folder...',
          error: 'Could not rebuild folder'
        })
      })
  }
</script>

<style lang="scss">
  .modal {
    min-width: 582px;
    min-height: 140px;
    max-height: 60vh;
    max-width: 30vw;
    background-color: var(--clr-off-black);

    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    text-align: center;
    color: var(--clr-cream);

    padding-top: 2rem;
    padding-bottom: 2rem;

    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .modal-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100dvh;

    background-color: rgba(0, 0, 0, 0.5);

    z-index: 100;
  }

  #modal-delete {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
  }

  .modal-input {
    display: inline-flex;
    flex-direction: column;
    align-items: center;

    width: 80%;

    gap: 1rem;
  }

  .modal input {
    width: 100%;
    height: 2.5rem;
    padding: 0.5rem 1rem;
    background-color: var(--clr-off-cream-dark);
    border: none;
    box-sizing: border-box;
  }

  #closebtn {
    position: absolute;
    right: 0;
    top: 0;

    height: 24px;
    padding: 4px;
  }

  #closebtn > svg {
    width: 1rem;
    height: 1rem;
  }

  #closebtn > svg > path {
    fill: var(--clr-off-black);
  }

  #delete-icon {
    width: 92px;
    height: 92px;
  }

  #delete-icon > path {
    fill: var(--clr-cream);
  }

  .buttons {
    display: flex;
    flex-direction: row;
    gap: 1rem;
  }

  .buttons > button {
    width: 132px;
    padding: 0.5rem;
    background: var(--clr-off-cream-dark);
    font-size: 1rem;
  }

  .modal .mid-section {
    display: flex;
    height: 100%;
    min-height: 200px;
    min-width: 400px;
    flex-direction: column;
    justify-content: flex-start;
    overflow-y: scroll;
    padding: 1rem;

    background-color: var(--clr-cream);
    color: var(--clr-off-black);
  }

  .modal .mid-section > div:last-child {
    margin-bottom: 24px;
  }

  .modal .each-row:hover {
    background-color: var(--clr-off-cream-dark);
  }

  .modal .selected {
    background-color: var(--clr-yellow) !important;
  }

  .left-text {
    min-width: calc(400px + 2rem);
    text-align: left;
  }

  #share-link-container {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 1rem;
    text-align: left;
  }

  #share-link-container > a {
    max-width: 100%;
    text-overflow: ellipsis;
    overflow-x: hidden;
    white-space: nowrap;
  }

  ul {
    width: 100%;
    margin: 0;
    padding: 0;
  }

  #share-address-container {
    width: 100%;
    padding: 0rem 0.5rem;
    min-height: 8rem;
    max-height: 8rem;
    overflow-y: scroll;
  }

  li {
    list-style: none;
    text-align: left;
  }

  .big-btn {
    padding: 0.5rem 1rem;
  }

  #share-title {
    width: 100%;
    text-align: left;
  }

  #share-bar-container {
    width: 100%;
    flex-direction: row;
    display: inline-flex;
    gap: 1rem;
  }

  #share-bar-container > button {
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .left {
    align-content: flex-start;
    width: 100%;
  }

  .mt {
    margin-top: 1rem;
  }

  .sharelink {
    color: var(--clr-cream) !important;
  }
</style>
