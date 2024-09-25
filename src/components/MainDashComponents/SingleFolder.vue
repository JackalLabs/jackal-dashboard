<template>
  <div class="single-folder" :class="{active: isSelected()}" @click="selectFolder(props.info)" @dblclick="openFolder">
    <FolderIcon />
    <p>{{ props.info.whoAmI }}</p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
  import { toast } from 'vue3-toastify'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { IFolderMetaData } from '@jackallabs/jackal.js'
  import { isFolderMetaData } from '@/helpers/util.ts'

  const jackal = useJackalStore()
  const local = useLocalStore()

  const props = defineProps<{
    info: IFolderMetaData
  }>()

  async function openFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    console.log(props.info)
    const path = `${jackal.currDir}/${props.info.whoAmI}`

    jackal.currDir = path
    await toast.promise(jackal.buildChildren(), {
      error: `Can't load ${path}`,
    })

  }

  function isSelected(): boolean {
      const itemExists = local.multiSelected.some((file) => {
        if (isFolderMetaData(file)) {
          return file.whoAmI === props.info.whoAmI
        }
        return false
      })
      return itemExists
  }


  async function selectFolder(info: IFolderMetaData) {
    console.log("clicked!")
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    if (!local.isShiftPressed) {
      local.multiSelected.length = 0
    } else {
      const itemExists = local.multiSelected.some((file) => {
        if (isFolderMetaData(file)) {
          return file.whoAmI === info.whoAmI
        }
        return false
      });
      console.log("already in list?", itemExists)

      if (itemExists) {
        local.multiSelected = local.multiSelected.filter((file) => {
          if (isFolderMetaData(file)) {
            return file.whoAmI !== info.whoAmI
          }
          return true
        });
        return
      }
    }
    console.log(info)
    const n = local.multiSelected.push(info)
    console.log(n , local.multiSelected)
  }


</script>

<style lang="scss">
  .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
    cursor: pointer;
  }

  .single-folder:hover {
    background: var(--clr-off-cream-dark);
  }


</style>
