<template>
  <div class="create-vault invert">
    <div class="top">
      <h1>Create your Jackal Vault.</h1>
      <div class="steps">
        <div class="nodule">
          <span>
            <template v-if="step < 1">
              <CheckBox />
            </template>
            <template v-else>
              <CheckMark />
            </template>
          </span>
          <h2 :class="{ 'focus-highlight': step === 0 }">
            Create your key pair.
          </h2>
          <p>
            Generate a unique private and public key based on your seed phrase,
            this ensures your seed phrase will never be exposed to the web. Your
            private key will never leave your device.
          </p>
          <template v-if="step === 0">
            <button class="yellow-btn" @click="create">Let's do it!</button>
          </template>
        </div>

        <div class="nodule">
          <span>
            <template v-if="step < 2">
              <CheckBox />
            </template>
            <template v-else>
              <CheckMark />
            </template>
          </span>
          <h2 :class="{ 'focus-highlight': step === 1 }">
            Link your public key.
          </h2>
          <p>
            Linking your public key on the chain makes your account
            discoverable. (Your account, not your data. Relax!) This allows
            other users to share files with you.
          </p>
          <template v-if="step === 1">
            <button class="yellow-btn" @click="link">Let's do it!</button>
          </template>
        </div>

        <div class="nodule">
          <span>
            <CheckBox />
          </span>
          <h2 :class="{ 'focus-highlight': step === 2 }">Ready your vault.</h2>
          <p>
            This transaction creates your personal vault on the Jackal protocol.
            A sanctuary for your data.
          </p>
          <template v-if="step === 2">
            <button class="yellow-btn" @click="ready">Let's do it!</button>
          </template>
        </div>
      </div>
    </div>
  </div>
  <WalletInfoBottom id="create-page-wallet" class="wallet-invert" />
</template>

<script lang="ts" setup>
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'
  import { useJackalStore } from '@/stores'
  import router from '@/router'
  import { ref } from 'vue'
  import CheckBox from '@/assets/svg/vault-icons/CheckBox.vue'
  import CheckMark from '@/assets/svg/vault-icons/CheckMark.vue'
  import { toast } from 'vue3-toastify'

  const jackal = useJackalStore()

  const step = ref(0)

  async function create() {
    try {
      await jackal.upgradeStorageHandler()
      step.value++
    } catch (err) {
      console.error(err)
    }
  }

  async function link() {
    if (!jackal.storage) {
      toast("Could not link key", {type: 'error'})
      return
    }
    try {
      await toast.promise(jackal.storage.registerPubKey({ broadcastOptions: {monitorTimeout: 120}}), {
        pending: "Linking Public Key",
        error: "Could not link key",
        success: "Linked Public Key!"
      })
      step.value++
    } catch (err) {
      //!todo
      // Prompt user to try again, because if page is refreshed, user won't be able to see this CreateVault screen again.
      console.error(err)
    }
  }

  async function ready() {
    if (!jackal.storage) {
      throw new Error("Jackal Storage not ready yet.")
    }

    await toast.promise(jackal.storage.initStorage(), {
      pending: "Initializing Storage Account...",
      error: "Failed to initialize storage account"
    }).then(async () => {
      step.value++
      await router.push({ name: 'Vault' })
    })

  }
</script>

<style lang="scss">
  .invert {
    background-color: var(--clr-box-bg);
    color: var(--clr-text-offset);
  }

  .create-vault {
    height: 85vh;

    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .create-vault .top {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    padding-top: 5rem;
    padding-left: 3rem;
    box-sizing: border-box;
  }

  .create-vault .top .steps {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 3rem;
    height: 100%;
  }

  .create-vault .top .steps .nodule {
    width: 250px;
    height: 30rem;
    display: flex;
    flex-direction: column;
  }

  .nodule > button {
    margin-top: auto;
    max-width: 80%;
  }

  .nodule > button:hover {
    background-color: var(--clr-off-cream-dark);
    color: var(--clr-off-black);
  }

  .create-vault .top .steps .nodule h2 {
    font-size: 2.5rem;
  }

  .focus-highlight {
    color: var(--clr-text-focus);
  }

  #create-page-wallet {
    margin-bottom: 3rem;
  }


</style>
