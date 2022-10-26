<template>
  <div class="governance">
    <div class="content">
      <div class="topper">
        <div class="breadcrumbs">Governance > <span> Staking </span></div>
        <button class="settings-btn">
          <component :is="svg.settings" />
        </button>
      </div>
      <div class="nav-options">
        <h2 class="staking-active">Staking</h2>
        <h2>Proposals</h2>
      </div>
      <div class="staking-info">
        <div class="info-panel total">
          <p>Total Staked</p>
          <p class="token-amount">{{ stakedTotal }} <span>JKL</span></p>
          <p class="dollar-value"></p>
        </div>
        <div class="info-panel available">
          <p>Available to Stake</p>
          <p class="token-amount">
            {{
              jklBalance.toLocaleString(undefined, {
                maximumFractionDigits: 2
              })
            }}
            <span>JKL</span>
          </p>
          <div class="bottom">
            <p class="dollar-value"></p>
            <!-- <div class="info-panel-btn" @click="testRefresh">Stake</div> -->
          </div>
        </div>
        <div class="info-panel claimable">
          <p>Claimable Rewards</p>
          <p class="token-amount">
            {{ claimableTotal }} <span>JKL</span>
          </p>
          <div class="bottom">
            <p class="dollar-value"></p>
            <div class="info-panel-btn" @click="claimRewardsClick">Claim</div>
          </div>
        </div>
      </div>
      <div class="my-validators">
        <div class="text-bar">
          <h2>My Validators</h2>
          <div class="more-info">
            <p>Amount Staked</p>
            <p>Claimable Rewards</p>
          </div>
        </div>
        <Validator
          v-for="(validator, index) in myValidators"
          :key="index"
          :info="validator"
          :myValidator="true"
        />
      </div>
      <div class="all-validators">
        <div class="text-bar">
          <h2>All Validators</h2>
          <div class="more-info">
            <p>Voting Power</p>
            <p>Commission Rate</p>
          </div>
        </div>

        <Validator
          v-for="(validator, index) in validators"
          :key="index"
          :info="validator"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import ICoin from '@/interfaces/ICoin'
import { IStakingValidator } from 'jackal.js/dist/interfaces'
import { Options, Vue } from 'vue-class-component'

import SettingsSvg from '@/assets/svg/SettingsIcon.vue'
import Validator from '@/components/Governance/Validator.vue'
import { getStore } from '@/pseudovuex'

@Options({
  components: {
    Validator
  },
  data: () => ({
    activeStore: getStore(),
    svg: {
      settings: SettingsSvg
    }
  }),
  methods: {
    async claimRewardsClick() {
      if (!this.activeStore?.globalGov) throw new Error()
      const validatorArr = await Promise.all(this.myValidators.map(async (validator: IStakingValidator) => validator.operator_address))
      return await this.activeStore.globalGov.claimDelegatorRewards(validatorArr)
    }
  },
  computed: {
    async jklBalance () {
      return await this.activeStore.getJackalBalance()
    },
    async stakedTotal () {
      if (!this.activeStore?.globalGov) throw new Error()
      return await this.activeStore.globalGov.getTotalStaked()
    },
    async claimableTotal () {
      if (!this.activeStore?.globalGov) throw new Error()
      const rewards = await this.activeStore.globalGov.getTotalRewards()
      return rewards.total.reduce((acc: number, coin: ICoin) => {
        acc += Number(coin.amount)
        return acc
      }, 0)
    },
    async myValidators () {
      if (!this.activeStore?.globalGov) throw new Error()
      return await this.activeStore.globalGov.delegatedValidators()
    },
    async validators () {
      if (!this.activeStore?.globalGov) throw new Error()
      return await this.activeStore.globalGov.getAllValidatorDetails()
    }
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
  /* background: #0B152C; */
  border-radius: 14px;
  gap: 10px;
  padding-left: 20px;
  /* color: #C0C5CE; */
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
.settings-btn {
  height: 53px;
  width: 60px;
  margin-left: 30px;
  /* background: #0B152C; */
  border-radius: 14px;
  align-items: center;

  box-shadow: none;
  display: flex;
  justify-content: center;
  align-content: center;
  align-items: center;
  font-size: large;
}

.nav-options {
  display: flex;
  gap: 2rem;
  color: #757b87;
}
.nav-options .staking-active {
  padding-bottom: 5px;
  border-bottom: 3px solid #068286;
  /* color: white; */
}

.staking-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  position: relative;
}
.total {
  background: #331c39;
}
.available {
  background: #101c3e;
}
.info-panel-btn:hover {
  cursor: pointer;
}
.available .info-panel-btn {
  background: #3e57b3;
}
.claimable {
  background: #052e3e;
}
.claimable .info-panel-btn {
  background: #0bb4b2;
}
.info-panel {
  width: 25%;
  border-radius: 25px;
  padding: 1rem 1rem;
  /* padding-right: 1.2rem; */
  display: flex;
  flex-direction: column;
  color: #c0c5ce;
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
.token-amount span {
  font-size: initial;
}
.info-panel-btn {
  color: white;
  font-size: 16px;
  width: fit-content;
  height: fit-content;
  padding: 2px 30px;
  border-radius: 8px;
  font-weight: 600;
}
.text-bar {
  align-items: center;
  display: grid;
  grid-template-columns: auto 320px;
}
.more-info {
  display: flex;
  gap: 3rem;
  font-size: 12px;
  color: #757b87;
}
</style>
