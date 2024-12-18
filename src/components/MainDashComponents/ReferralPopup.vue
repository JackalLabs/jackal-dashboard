<template>
  <div class="referral">
    <div>
      <XIcon id="x-icon" @click="local.closePopup" />
    </div>

    <div class="each">
      <div class="text-wrapper" v-if="name">
        <p>{{ name }}</p>
        <span>My referral code</span>
      </div>
      <div v-else class="text-wrapper">
        <p>You don't have a primary Jackal Name set</p>
      </div>
      <div class="btn" @click="generateRefLink" v-if="name">Copy Referral Link</div>
      <a class="btn" v-else href="https://names.jackalprotocol.com/" target="_blank">Go to Jackal Names</a>
    </div>

<!--    <div class="each">-->
<!--      <div class="text-wrapper">-->
<!--        <p>[16]</p>-->
<!--        <span>Number of users referred</span>-->
<!--      </div>-->
<!--    </div>-->

<!--    <div class="each">-->
<!--      <div class="text-wrapper">-->
<!--        <p>[2455] JKL</p>-->
<!--        <span>Total rewards from referrals </span>-->
<!--      </div>-->
<!--    </div>-->

    <!-- Leaderboard  -->
    <!-- <div class="each">
      <div class="text-wrapper">
        <p>[108]</p>
        <span>Leaderboard rank</span>
      </div>
      <div class="btn" @click="leaderBoard">View Leaderboard</div>
    </div> -->

    <ThinDarkHorizontal class="thin-dark" />
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore, useLocalStore } from '@/stores'

  import XIcon from '../../assets/svg/vault-icons/XIcon.vue'
  import ThinDarkHorizontal from '@/assets/svg/Tiles/ThinDarkHorizontal.vue'
  import { toast } from 'vue3-toastify'
  import { onMounted, ref } from 'vue'

  const jackal = useJackalStore()
  const local = useLocalStore()

  const name = ref('')

  function generateRefLink() {

    if (name.value.length < 1) {
      toast.error("Cannot create a referral link with no code.")
      return
    }

    const baseUrl = 'refer.jackalprotocol.com'
    const url = `https://${baseUrl}/?r=${name.value}`
    navigator.clipboard.writeText(url)
    toast('Referral Link Copied')
  }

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
</script>

<style lang="scss">
  .referral {
    background: var(--clr-off-black);
    color: var(--clr-cream);
    padding: 50% 15%;
    margin-top: -35%;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    position: relative;
  }
  #x-icon {
    float: right;
  }
  #x-icon:hover {
    transform: scale(1.2);
    transition: 0.2s ease-in-out;
    cursor: pointer;
  }
  .referral .each {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;
    width: 80%;
  }

  .referral .each .text-wrapper {
    display: flex;
    flex-direction: column;
    font-size: 25px;
  }
  .referral .each p {
    margin: 10px 0;
  }

  .referral .each .text-wrapper span {
    color: #6a6a6a;
    font-size: 18px;
  }

  .referral .each .btn {
    color: var(--clr-off-black);
    background: var(--clr-cream);
    padding: 1rem 1.5rem;
  }

  .referral .btn-wrapper {
    display: flex;
    gap: 10px;
  }
  .referral .btn-wrapper > * {
    background: var(--clr-cream);
    padding: 10px;
    height: 30px;
    width: 30px;
    cursor: pointer;
  }

  .referral .thin-dark {
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: 2;
    // width: 70vw;
  }

  a {
    margin: 0;
  }

  .btn {
    text-decoration: none;
    font-size: 1rem;
    text-align: center;
    min-width: fit-content;
  }
</style>
