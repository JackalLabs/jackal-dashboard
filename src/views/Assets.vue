<template>
  <div class="assets">
    <PopupModal v-if="showPopup" v-on:click.self="togglePopup(false)">
      <!-- Deposit window -->
      <div v-if="depositMode" class="deposit-withdraw-window">
        <h1>Deposit Asset</h1>
        <p>[drop down to pick asset here]</p>
        <button class="primary-btn">Next</button>
      </div>
      <!-- Withdraw window -->
      <div v-else class="deposit-withdraw-window">
        <h1>Withdraw Asset</h1>
        <p>[drop down to pick asset here]</p>
        <button class="primary-btn">Next</button>
      </div>
    </PopupModal>

    <div class="top">
      <h1>My Jackal Assets</h1>
      <div>
        <button class="primary-btn" @click="depositClick()">Deposit</button>
        <button class="secondary-btn" @click="withdrawClick()">Withdraw</button>
      </div>
    </div>
    <div class="summary">
      <div class="total-assets">
        <p>Total Assets</p>
        <p>$1,059</p>
      </div>
      <div class="unbonded-assets">
        <p>Unbonded Assets</p>
        <p>$89.7</p>
      </div>
      <div class="bonded-assets">
        <p>Bonded Assets</p>
        <p>$904</p>
      </div>
      <div class="staked-jkl">
        <p>Staked JKL</p>
        <p>$62.9</p>
      </div>
    </div>
    <div class="all-assets">
      <h2>Assets</h2>
      <div class="filter-option">
        <p>Hide zero balances</p>
        <input placeholder="Search assets" />
      </div>
      <div class="details">
        <div class="details-bar">
          <p>Asset/Chain</p>
          <p>Balance</p>
          <p>Deposit</p>
          <p>Withdraw</p>
        </div>
        <div
          v-for="(eachToken, index) in assetList"
          :key="index"
          class="each-token"
        >
          <p>
            <span><img :src="eachToken.icon" /></span>{{ eachToken.name }}
          </p>
          <p>{{ eachToken.balance }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import jklTokenIcon from '@/assets/tokens/jkl_token_icon.png'
import usdcTokenIcon from '@/assets/tokens/usdc_token_icon.png'
import atomTokenIcon from '@/assets/tokens/atom_token_icon.png'
import PopupModal from '../components/PopupModal.vue'

@Options({
  props: {},
  components: {
    PopupModal
  },
  data: () => ({
    showPopup: false,
    depositMode: false,
    assetList: [
      {
        name: 'Atom',
        balance: 5,
        icon: atomTokenIcon
      },
      {
        name: 'JKL',
        balance: 10,
        icon: jklTokenIcon
      },
      {
        name: 'USDC',
        balance: 10,
        icon: usdcTokenIcon
      }
    ]
  }),
  methods: {
    depositClick() {
      this.togglePopup(true)
      this.depositMode = true
    },
    withdrawClick() {
      this.togglePopup(true)
      this.depositMode = false
    },
    togglePopup(status) {
      this.showPopup = status
    }
  }
})
export default class Assets extends Vue {}
</script>

<style scoped lang="scss">
.assets {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.top {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0 50px;
}
.primary-btn {
  padding: 0.5rem 1.2rem;
  border-radius: 14px;
  border: 1px solid #040d21;
  background-color: #078286;
  font-weight: bold;
  margin: 0 0.5rem;
}
.primary-btn:hover {
  cursor: pointer;
  background-color: #0b152c;
  border: 1px solid #078286;
  color: white;
}
.secondary-btn {
  padding: 0.5rem 1.2rem;
  border-radius: 14px;
  border: 1px solid #078286;
  background-color: transparent;
  color: white;
  font-weight: bold;
}
.secondary-btn:hover {
  cursor: pointer;
  background-color: #078286;
  border: 1px solid #0b152c;
  color: white;
}

.summary {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 0 50px;
}
.summary p:nth-child(2) {
  margin-top: -1rem;
  font-size: 2.5rem;
  font-weight: 600;
}

.all-assets {
  background: #384e6f;
  padding: 0 50px;
}
h2 {
  margin-bottom: 0;
}
.filter-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.details-bar {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  background: #2c3d56;
  padding: 8px 20px;
  border-top-right-radius: 15px;
  border-top-left-radius: 15px;
  border-bottom: 1px solid #7c797c;
}
.details-bar p {
  color: #7c797c;
}
.details-bar p:first-child {
  min-width: 250px;
}
.each-token {
  display: flex;
  align-items: center;
  font-size: 1.2rem;
  padding: 0 20px;
  border-bottom: 1px solid #7c797c;
}

.each-token p:first-child {
  min-width: 350px;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.each-token img {
  max-width: 40px;
}

.deposit-withdraw-window {
  padding: 1.5rem 2rem;
  padding-right: 3rem;
  z-index: 1;
  background: #0b152c;
  border: 1px solid #078286;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1rem;
  position: relative;
  min-width: 40vw;
}
</style>
