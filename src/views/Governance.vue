<template>
  <div class="governance">
    <div class="content">
      <div class="topper">
        <div class="breadcrumbs">
          Governance > <span> Staking </span>
        </div>
        <button class="settings btn">
          <component :is="svg.settings" />
        </button>
      </div>
      <div class="nav-options">
        <h2 class="active">Staking</h2>
        <h2>Proposals</h2>
      </div>
      <div class="staking-info">
        <div class="info-panel total">
          <p>Total Staked</p>
          <p class="token-amount">38,172.62 <span>SCRT</span></p>
          <p class="dollar-value">$40,882</p>
        </div>
        <div class="info-panel available">
          <p>Available to Stake</p>
          <p class="token-amount">692.47 <span>SCRT</span></p>
          <div class="bottom">
            <p class="dollar-value">$728</p>
            <div class="info-panel-btn">Stake</div>
          </div>
        </div>
        <div class="info-panel claimable">
          <p>Claimable Rewards</p>
          <p class="token-amount">26.39 <span>SCRT</span></p>
          <div class="bottom">
            <p class="dollar-value">$35</p>
            <div class="info-panel-btn">Claim</div>
          </div>
        </div>
      </div>
      <div class="my-validators">
        <h2>My Validators</h2>

      </div>
      <div class="all-validators">
        <h2>All Validators</h2>
        <Validator
          v-for="(validator, index) in validators"
          :key="index"
          :info="validator"
        />
      </div>

    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'

import SettingsSvg from '@/assets/svg/SettingsIcon'
import Validator from '@/components/Governance/Validator.vue'

@Options({
  components: {
    Validator
  },
  data: () => ({
    validators: [],
    svg: {
      settings: SettingsSvg
    }
  }),
  methods: {
    testBoi () {
      console.log(this.validators)
    },
    async getValidatorList () {
      try {
        const res = await fetch('https://rest.bd.evmos.org:1317/staking/validators')
        const data = await res.json()
        const randomSort = await data.result.sort(() => 0.5 - Math.random())
        this.validators = await randomSort.slice(0, 10)
      } catch (error) {
        console.log(error)
      }
    }
  },
  created () {
    this.getValidatorList()
  }
})
export default class Governance extends Vue {}
</script>

<style scoped>
.governance {
  display: flex;
  flex-direction: row;
  overflow-y: auto;
  padding: 0 50px;
}
.governance::-webkit-scrollbar {
    display: none;
}
.content {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 0px;
  gap: 24px;
}
.topper {
  width: 100%;
  margin-top: 36px;
  display: flex;
  flex-direction: row;
}
.breadcrumbs {
  width: calc(100% - 90px);
  display: flex;
  align-items: center;
  background: #0B152C;
  border-radius: 14px;
  gap: 10px;
  padding-left: 20px;
}
.btn {
  border: 0;
  box-shadow: none;
  background: none;
  display: flex;
  justify-content: center;
  align-content: center;
  align-items: center;
  font-size: large;
}
.settings {
  height: 53px;
  width: 60px;
  margin-left: 30px;
  background: #0B152C;
  border-radius: 14px;
  align-items: center;
}

.nav-options{
  display:flex;
  gap: 2rem;
  color: #757B87;
}
.nav-options .active{
  padding-bottom: 5px;
  border-bottom: 3px solid #068286;
  color: white;
}

.staking-info{
  display: flex;
  align-items: center;
  justify-content: center ;
  gap: 2rem;
  position: relative;
}
.total {
  background: #331c39;
}
.available {
  background: #101c3e;
}
.available .info-panel-btn{
  background: #3e57b3;
}
.claimable {
  background: #052e3e;
}
.claimable .info-panel-btn{
  background: #0bb4b2;
}
.info-panel{
  width: 25%;
  border-radius: 25px;
  padding: 1rem 1rem;
  /* padding-right: 1.2rem; */
  display: flex;
  flex-direction: column;
}
.info-panel p {
  margin: 5px 0;
}
.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.token-amount {
  color: white;
  font-size: 25px;
  font-weight: 600;
}
.token-amount span{
  font-size:initial;
}
.info-panel-btn{
  color: white;
  font-size: 16px;
  width: fit-content;
  height: fit-content;
  padding: 2px 30px;
  border-radius: 8px;
  font-weight: 600;
}
</style>
