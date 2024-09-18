<template>
  <div v-if="local.modalOpen" class="modal-background">
    <div class="modal">
      <button id="closebtn" @click="close"><XIcon /></button>

      <div>
        <div id="modal-delete" v-if="local.modalOpen == 1">
          <DeleteIcon id="delete-icon"/>
          <p>Are you sure you want to delete <span class="bold">{{ local.userSelected?.fileMeta.name }}</span>?</p>
          <div class="buttons">
            <button class="btn" @click="close">Cancel</button>
            <button @click="confirmDelete" class="btn red-btn">Delete</button>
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

  const local = useLocalStore()
  const jackal = useJackalStore()

  function close() {
    console.log("closing modal")
    local.closeModal()
  }

  async function confirmDelete() {
    close()
    if (!local.userSelected) {
      toast('Can\'t download "nothing"')
      return
    }
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    const ulid = local.userSelected.fileMeta.name
    await toast.promise(
      jackal.storage?.deleteTargets({targets: ulid}),
      {
        pending: 'Deleting file...',
        error: 'Could not delete file',
        success: 'Deleted file!'
      }
    )
  }
</script>

<style lang="scss">
  .modal {
    min-width: 582px;
    min-height: 200px;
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
  }

  .modal-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;

    background-color: rgba(0, 0, 0, 0.5);

    z-index: 100;
  }

  #modal-delete {
   display: inline-flex;
    flex-direction: column;
    align-items: center;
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
    padding: 10px;
    background: var(--clr-cream);
    font-size: 1rem;
  }


</style>
