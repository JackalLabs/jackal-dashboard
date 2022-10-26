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
          :walletAddress="this.walletAddress"
          :signingClient="this.signingClient"
          v-on:refreshGovData="refreshGovenanceData"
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
          :walletAddress="this.walletAddress"
          :signingClient="this.signingClient"
          v-on:refreshGovData="refreshGovenanceData"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import ICoin from '@/interfaces/ICoin'
import { Options, Vue } from 'vue-class-component'

import SettingsSvg from '@/assets/svg/SettingsIcon.vue'
import Validator from '@/components/Governance/Validator.vue'
import { getStore } from '@/pseudovuex'

import { SigningStargateClient } from '@cosmjs/stargate'

// const JACKAL_RPC_URL = 'http://localhost:1317/'
// const JACKAL_RPC_URL = `${getStore().globalWallet.queryAddr1317}/`

@Options({
  components: {
    Validator
  },
  data: () => ({
    activeStore: getStore(),

    signingClient: '',
    walletAddress: '',
    validators: [],
    myValidators: [],
    // totalClaimableRewards: 0,
    totalStaked: 0,
    svg: {
      settings: SettingsSvg
    }
  }),
  methods: {
    async initGovernance() {
      if (!this.activeStore.globalWallet) throw new Error()
      this.walletAddress = await this.activeStore.globalWallet.getJackalAddress()

      this.getStakingInfo()
    },
    async getStakingInfo() {
      if (!this.activeStore?.globalGov) throw new Error('No globalGov');

      const { total, rewards } = await this.activeStore.globalGov.getTotalRewards() || []
      const { denom, amount } = total[0]

      // const url = `${JACKAL_RPC_URL}/cosmos/distribution/v1beta1/delegators/${this.walletAddress}/rewards`
      // const res = await fetch(url)
      // const data = await res.json()
      //
      // // get rewards info
      // const { denom, amount } = data.total[0] || { denom: 'ujkl', amount: 0 }
      this.totalClaimableRewards =
        denom === 'ujkl' && (amount / 1000000).toFixed(0);
      // (await this.activeStore.globalGov.getMyValidatorDetails(e.validator_address)).
      // get myValidators
      const rewardsList = rewards
      rewardsList.map(async (e: any) => {

        await this.activeStore.globalGov.getMyValidatorDetails(e.validator_address)
        await this.activeStore.globalGov.getValidatorDetails(e.validator_address)

        const fetchAmountStaked = async () => {
          const url = `${JACKAL_RPC_URL}/staking/delegators/${this.walletAddress}/delegations/${e.validator_address}`
          const res = await fetch(url)
          const data = await res.json()
          return data.result.balance.amount
        }

        const fetchValidatorInfo = async () => {
          const url = `${JACKAL_RPC_URL}/cosmos/staking/v1beta1/validators/${e.validator_address}`
          const res = await fetch(url)
          const data = await res.json()
          // added claimable_reward
          data.validator.claimable_rewards = await e.reward[0].amount
          data.validator.amount_staked = await fetchAmountStaked()
          this.myValidators.push(data.validator)

          // add to total staked amount
          this.totalStaked =
            this.totalStaked + data.validator.amount_staked / 1000000
        }

        fetchValidatorInfo()
      })
    },
    async getValidatorList() {
      try {
        // test url
        // const res = await fetch('https://rest.bd.evmos.org:1317/staking/validators')
        const res = await fetch(`${JACKAL_RPC_URL}staking/validators`)
        const data = await res.json()
        const randomSort = await data.result.sort(() => 0.5 - Math.random())
        this.validators = await randomSort.slice(0, 30)
        console.log('this.validators', this.validators)
      } catch (error) {
        console.log(error)
      }
    },
    async claimRewardsClick() {

      if (!this.activeStore?.globalGov) throw new Error()
      return await this.activeStore.globalGov.claimDelegatorRewards()



      const txMsgs: any[] = []
      // Loop through each validator in order to claim all the rewards
      this.myValidators.map((e: any) => {
        txMsgs.push({
          typeUrl: '/cosmos.distribution.v1beta1.MsgWithdrawDelegatorReward',
          value: {
            delegatorAddress: this.walletAddress,
            validatorAddress: e.operator_address
          }
        })
      })

      const fee = {
        amount: [
          {
            denom: 'ujkl',
            amount: '5000'
          }
        ],
        gas: '200000'
      }
      if (!this.activeStore.globalGov) throw new Error()
      await this.activeStore.globalGov.distributionTxClient.signAndBroadcast(this.walletAddress, txMsgs, fee)
      // await this.signingClient.signAndBroadcast()
      this.refreshGovenanceData()
    },
    async delegateClick() {
      console.log('click')
    },
    async refreshGovenanceData() {
      this.validators = []
      this.myValidators = []
      this.totalClaimableRewards = 0
      this.totalStaked = 0
      // this.jklBalance = 0
      // this.jklBalance = await this.activeStore.getJackalBalance()
      await this.getStakingInfo()
      await this.getValidatorList()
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
  },
  mounted() {
    this.initGovernance()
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
