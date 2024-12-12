<template>
  <div id="welcomePop" v-if="referral && !popupClosed">
    <div id="blinder" @click="() => {
      popupClosed = true
    }"></div>
    <div id="closeBlinder" @click="() => {
      popupClosed = true
    }"><XIcon /></div>
    <div id="pop">
      <div id="bubble">
        <h1>How to Save on Storage</h1>

        <ol>
          <li>Sign into Jackal Vault.</li>
          <li>Use my code <span class="highlight">{{ referral }}.jkl</span> at checkout to save up to 10%.</li>
          <li>Feel the euphoric sensations of realizing your data is in a back doorless, secured by math and code, data sanctuary.</li>
        </ol>
      </div>

      <JackieHead id="head"/>

      <a id="qlink" href="https://jackalprotocol.com" target="_blank">What's Jackal?</a>

    </div>
  </div>
  <div
    class="welcome"
    :class="[stage === 'create' ? 'welcome-override' : 'welcome', (referral && !popupClosed) ? 'blurry' : '']"
  >
    <div class="left-welcome">
      <template v-if="stage === 'wallet'">
        <ConnectWallet />
      </template>
      <template v-else-if="stage === 'purchase'">
        <PurchasePlan />
      </template>
      <template v-else-if="stage === 'create'">
        <CreateVault />
      </template>
      <template v-else-if="stage === 'welcome'">
        <WelcomeBack />
      </template>
    </div>

    <div class="rest-welcome">
      <template v-if="stage === 'purchase'">
        <GetJKL />
<!--        <DefaultRest />-->
      </template>
      <template v-else-if="stage === 'create'">
        <SmallRest />
      </template>
      <template v-else>
        <DefaultRest />
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue'
  import GetJKL from '@/components/VaultWelcomeParts/GetJKL.vue'
  import DefaultRest from '@/components/VaultWelcomeParts/DefaultRest.vue'
  import ConnectWallet from '@/components/VaultWelcomeParts/ConnectWallet.vue'
  import WelcomeBack from '@/components/VaultWelcomeParts/WelcomeBack.vue'
  import PurchasePlan from '@/components/VaultWelcomeParts/PurchasePlan.vue'
  import CreateVault from '@/components/VaultWelcomeParts/CreateVault.vue'
  import SmallRest from '@/components/VaultWelcomeParts/SmallRest.vue'
  import { useJackalStore } from '@/stores'
  import { useRoute } from 'vue-router'
  import JackieHead from '@/assets/svg/JackieHead.vue'
  import XIcon from '@/assets/svg/vault-icons/XIcon.vue'

  const jackal = useJackalStore()
  const route = useRoute()

  const popupClosed = ref(false)

  const referral = computed(() => {
    const { r } = route.query
    if (!r) {
      return ""
    }

    if (typeof r === "string") {
      return r
    }

    return r.toString()
  })



  const stage = computed(() => {

    if (!jackal.ready.wallet) {
      return 'wallet'
    }

    if (!jackal.ready.storage) {
      return 'purchase'
    }

    if (jackal.ready.existingKey) {
      return 'welcome'
    }

    if (!jackal.ready.createdKey) {
      return 'create'
    }

    return ''
  })
</script>

<style lang="scss">
  .welcome {
    display: flex;
    flex-direction: row;
    max-height: 100dvh;
    height: 100dvh;
  }
  .welcome-override {
    display: grid;
    grid-template-columns: 6fr 1fr;
    background-color: var(--clr-box-bg);
  }
  .welcome > div {
    max-height: 100dvh;
  }

  .left-welcome {
    display: inline-flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
    margin-top: 0rem;
    margin-bottom: 0rem;
  }

  .bottom {
    justify-content: space-between;
    margin-left: 0;
    display: inline-flex;
    align-items: flex-end;
    height: min-content;
  }

  .mb2 {
    margin-bottom: 2rem;
  }

  button:hover {
    background-color: var(--clr-yellow);
  }

  button {
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    background-color: var(--clr-off-cream-dark);
  }


  .bottom > p {
    height: min-content;
  }

  .flex-down {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-items: flex-end;
    justify-content: flex-end;
    padding-right: 3rem;
  }

  .top {
    display: flex;
    flex-direction: column;
    padding-top: 5rem;
  }

  #welcomePop {
    display: flex;
    position: absolute;
    left: 0;
    top: 0;
    height: 100dvh;
    width: 100dvw;
    z-index: 10;
    justify-content: center;
    align-items: center;
  }

  #blinder {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: black;
    opacity: 0.4;
  }

  .blurry {
    filter: blur(2px);
  }

  #pop {
    width: 35rem;
    height: 35rem;
    background-color: var(--clr-cream);
    box-sizing: border-box;
    border-style: solid;
    border-width: 1rem;
    border-color: var(--clr-yellow);
    z-index: 101;

    padding-left: 2rem;
    padding-right: 2rem;

    position: relative;
  }

  .highlight {
    background-color: var(--clr-yellow);
    font-weight: bold;
    padding: 0.1rem 0.25rem;
    color: var(--clr-off-black);
  }

  ol {
    padding-left: 1rem;
  }

  #bubble >h1 {
    font-size: 3.5rem;
  }

  #bubble {
    background-color: var(--clr-off-black);
    color: var(--clr-cream);
    font-size: 1rem;

    box-sizing: border-box;
    padding: 2rem;
    position: relative;
  }


  #bubble:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 75%;
    width: 0;
    height: 0;
    border: 40px solid transparent;
    border-top-color: var(--clr-off-black);
    border-bottom: 0;
    margin-left: -10px;
    margin-bottom: -40px;
    transform: scaleX(0.6);
  }

  #qlink {
    color: var(--clr-off-black);
    position: absolute;
    bottom: 1rem;
    right: 1rem;
    font-size: 0.8rem;
  }

  #head {
    position: absolute;
    bottom: 0;
    right: 7rem;
  }

  #closeBlinder {
    position: absolute;
    top: calc(50% - 19.5rem);
    right: calc(50% - 21rem);
    z-index: 101;
    background-color: var(--clr-cream);
    padding: 0.5rem;
    display: flex;
    cursor: pointer;
  }

  #closeBlinder > * > * {
    fill: var(--clr-off-black);
  }

  #closeBlinder > * {
    height: 2rem;
    width: 2rem;
  }

  #closeBlinder:hover > * {
    transform: scale(1.2);
  }


</style>
