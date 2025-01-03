<template>
  <div class="welcome-back">
    <div class="top">
      <h1>Welcome back, {{ name }}.</h1>
      <p>
        We missed you! Not really though, cause there is no “we”. Jackal is just
        code, there are no human emotions here. Jackal can’t “miss” anything. -
        anyways... welcome back!
      </p>
      <button style="max-width: 400px" class="yellow-btn" @click="unlock">
        Unlock vault
      </button>
    </div>
  </div>
  <WalletInfoBottom />
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import router from '@/router'
  import { standardizeName } from '@/helpers/util'
  import { toast } from 'vue3-toastify'

  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'
  import { onMounted, ref } from 'vue'

  const jackal = useJackalStore()

  const name = ref(standardizeName(jackal.address))

  onMounted(async () => {
    if (!jackal.rns) {
      return
    }

    try {
      const n = await jackal.rns.getPrimaryName()
      if (!n) {
        return
      }
      name.value = n.name
    } catch (_) {
      return
    }
  })

  async function unlock() {
    try {
      await jackal.upgradeStorageHandler()
    } catch (error) {
      console.error(error)
      toast.warn('Please approve transaction to unlock vault')
    }
    if (jackal.ready.signer) {
      await router.push({ name: 'Vault' })
    }
  }
</script>

<style lang="scss">
  .welcome-back {
    display: flex;
    min-width: 30vw;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .welcome-back > .top {
    margin-left: 3rem;
    margin-right: 3rem;
  }

  .welcome-back h1 {
    display: inline-block;
    word-break: break-word;
  }
</style>
