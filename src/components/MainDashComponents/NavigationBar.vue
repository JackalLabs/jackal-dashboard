<template>
  <div class="navigation">
    <span v-for="(item, index) in items" :key="index" class="item-span" @click="goToFolder(item.path)"><span class="slash" v-if="(index>0)">\</span><span class="nav-name">{{ item.name }}</span></span>
  </div>
  
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import { toast } from 'vue3-toastify'
  import { onMounted, ref, Ref, watch } from 'vue'

  const jackal = useJackalStore()

  const items: Ref<{name: string, path: string}[]> = ref([])

  async function getItems() {
    const folderNames = jackal.currDir.split("/");

    const newItems = await Promise.all(
      folderNames.map(async (name, index) => {
        const path = folderNames.slice(0, index + 1).join("/");

        if (index === folderNames.length - 1 && jackal.rns) {
          try {
            const rnsName = await jackal.rns.getPrimaryName(name);
            if (rnsName !== undefined) {
              return {
                name: `${rnsName.name}.${rnsName.tld}`,
                path,
              };
            }
          } catch (error) {
            console.error(`Error fetching RNS name for ${name}:`, error);
            // Optionally handle the error or set a default name
          }
        }

        return { name, path };
      })
    );

    items.value = newItems;
  }


  watch(
    () => jackal.currDir, // Make sure jackal.currDir is reactive
    () => {
      console.log(jackal.currDir);
      getItems();
    }
  );

  onMounted(() => {
    getItems()
  })

  async function goToFolder(path: string) {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    jackal.currDir = path

    await toast.promise(jackal.buildChildren(), {
      error: `Can't load ${path}`,
    })
  }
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
