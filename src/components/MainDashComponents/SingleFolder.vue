<template>
  <div class="single-folder" :class="{active: isSelected()}" @click="selectFolder(props.info)" @dblclick="openFolder">
    <img class="userPic" width="30" height="30" :src="avatar" alt="user avatar" v-if="avatar.length > 0">
    <IdenticonIcon v-else-if="isInSharedFolder()" :name="props.info.whoAmI"/>
    <FolderIcon v-else/>
    <p>{{ name }}</p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
  import { toast } from 'vue3-toastify'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { IFolderMetaData } from '@jackallabs/jackal.js'
  import { isFolderMetaData } from '@/helpers/util.ts'
  import { onMounted, Ref, ref } from 'vue'
  import IdenticonIcon from '@/components/IdenticonIcon.vue'

  const jackal = useJackalStore()
  const local = useLocalStore()

  const avatar = ref('')
  const name: Ref<string> = ref('')

  const props = defineProps<{
    info: IFolderMetaData
  }>()

  onMounted(() => {
    updateName()
  })



  function isInSharedFolder() {
    return jackal.currDir === 'Shared' && props.info.whoAmI !== 'Recently Shared With Me'
  }

  async function updateName() {
    name.value =  props.info.whoAmI

    if (isInSharedFolder() && jackal.rns) {
      try {
        const primaryName = await jackal.rns.getPrimaryName(props.info.whoAmI)
        if (primaryName !== undefined) {
          name.value = `${primaryName.name}.${primaryName.tld}`

          const nameMeta = await jackal.rns.getNameMetaDetails(primaryName.name)
          avatar.value = nameMeta.data.avatar
        }
      } catch (e) {
        console.log("primary rns not found")
      }
    }
  }

  async function openFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    const path = `${jackal.currDir}/${props.info.whoAmI}`

    jackal.currDir = path
    await toast.promise(jackal.buildChildren(), {
      error: `Can't load ${path}`,
    })

  }

  function isSelected(): boolean {
    return local.multiSelected.some((file) => {
        if (isFolderMetaData(file)) {
          return file.whoAmI === props.info.whoAmI
        }
        return false
      })
  }


  async function selectFolder(info: IFolderMetaData) {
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
    local.multiSelected.push(info)
  }


</script>

<style lang="scss">
  .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 0.25fr 5fr 2fr 2fr;
    align-items: center;
    cursor: pointer;
  }

  .single-folder:hover {
    background: var(--clr-off-cream-dark);
  }


  .identicon {
    //border-radius: 1rem;
    //border-style: solid;
    //border-width: 0.1rem;
    background-color: var(--clr-off-black);
  }

</style>
