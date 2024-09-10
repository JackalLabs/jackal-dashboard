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
            this insures your seed phrase will never be exposed to the web. Your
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
    <WalletInfoBottom class="wallet-invert" />
    <div class="black-bg"></div>
  </div>
</template>

<script lang="ts" setup>
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'
  import { useJackalStore } from '@/stores'
  import router from '@/router'
  import { ref } from 'vue'
  import CheckBox from '@/assets/svg/vault-icons/CheckBox.vue'
  import CheckMark from '@/assets/svg/vault-icons/CheckMark.vue'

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
    try {
      await jackal.storage?.registerPubKey()
      step.value++
    } catch (err) {
      console.error(err)
    }
  }

  async function ready() {
    try {
      await jackal.storage?.initStorage()
      step.value++
      await router.push({ name: 'Vault' })
    } catch (err) {
      console.error(err)
    }
  }
</script>

<style lang="scss">
  .invert {
    background-color: var(--clr-box-bg);
    color: var(--clr-text-offset);
  }

  .create-vault {
    height: 100vh;
    // margin: 5rem 3rem;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
  }

  .create-vault h1 {
    font-size: 4rem;
  }

  .create-vault .top {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    // padding: 3rem;
  }

  .create-vault .top .steps {
    display: flex;
    justify-content: center;

    padding: 1rem;
    gap: 3rem;
  }

  .create-vault .top .steps .nodule {
    width: 250px;
  }

  .create-vault .top .steps .nodule h2 {
    font-size: 2.5rem;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
  }

  .yellow-btn {
    background-color: var(--clr-highlight-active);
    padding: 1rem 5rem;
    margin: 3rem 0;
  }

  .focus-highlight {
    color: var(--clr-text-focus);
  }

  .create-vault .black-bg {
    position: absolute;
    top: 0;
    left: 0;
    background: var(--clr-off-black);
    width: 100vw;
    height: 100vh;
    z-index: -1;
  }
</style>
