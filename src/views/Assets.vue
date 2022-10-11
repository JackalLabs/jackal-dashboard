<template>
  <div class="assets">
    <div class="top">
      <h1>My Jackal Assets</h1>
      <div>
        <button class="primary-btn">Deposit</button>
        <button class="secondary-btn">Withdraw</button>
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
import jklTokenIcon from '../../public/jkl_token_icon.png'
import usdcTokenIcon from '../../public/usdc_token_icon.png'
import atomTokenIcon from '../../public/atom_token_icon.png'

@Options({
  props: {},
  data: () => ({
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
  })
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
</style>
