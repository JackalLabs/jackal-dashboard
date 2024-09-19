<template>
  <div class="navigation">
    <span v-for="(item, index) in getItems()" :key="index" class="item-span" @click="goToFolder(item.name, item.path)"><span class="slash" v-if="(index>0)">\</span><span class="nav-name">{{ item.name }}</span></span>
  </div>
  
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import { toast } from 'vue3-toastify'

  const jackal = useJackalStore()

  function buildName(index: string | number, name: string) {
    console.log(index, name)
    if (index == 0) {
      return name
    }
    return `\\${name}`
  }
  
  function getItems() {
    const folderNames = jackal.currDir.split("/")

    const folders = folderNames.map((name, index) => {
      return {
        name,
        path: folderNames.slice(0, index + 1).join("/")
      };
    });

    return folders
  }

  async function goToFolder(name: string, path: string) {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    jackal.currDir = path

    await toast.promise(jackal.storage.loadDirectory(), {
      error: `Can't load ${path}`,
      pending: `Loading ${name}`
    })

    await toast.promise(jackal.buildChildren(), {
      error: `Can't load ${path}`,
      pending: `Loading ${name}`
    })
  }

  console.log(jackal.currDir)
</script>

<style lang="scss">
  .navigation {
    width: 80%;
    padding: 10px;
    background: var(--clr-off-cream-dark);
    height: 1.5rem;
    display: flex;
    align-items: center;
  }

  .navigation > span {
    cursor: pointer;
    color: var(--clr-off-black);
  }

  .navigation > span:hover > .nav-name{
    text-decoration: underline;
  }

  .navigation > span:last-child > .nav-name {
    font-weight: bold;
    opacity: 100%;
  }

  .navigation > span > .nav-name, .slash{
    opacity: 65%;
  }


</style>
