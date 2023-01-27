<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />
    <div class="main-container">
      <main>
        <h1>Staking</h1>
        <ul class="tiles">
          <li class="tile">
            <StakingPanel
              :panelLabel="'Total Staked'"
              :jklAmount="'38172.62'"
              :usd="0"
              :panelColor="''"
              :buttonLabel="''"
              :buttonFunc="''"
            />
          </li>
          <li class="tile">
            <StakingPanel
              :panelLabel="'Available to Stake'"
              :jklAmount="'11123.45'"
              :buttonLabel="'Stake'"
              :buttonFunc="''"
              :usd="0"
              :panelColor="''"
            />
          </li>
          <li class="tile">
            <StakingPanel
              :panelLabel="'Claimable Rewards'"
              :jklAmount="'.12345'"
              :buttonLabel="'Claim'"
              :buttonFunc="''"
              :usd="0"
              :panelColor="''"
            />
          </li>
        </ul>
        <h1>Validator</h1>
        <ul><li v-for="(validator, index) in data.allValidators" :key="index">
          <ValidatorPanel 
            :operatorAddress="validator.operatorAddress"
            :consensusPubkey="validator.consensusPubkey"
            :jailed="validator.jailed"
            :status="validator.status"
            :tokens="validator.tokens"
            :delegatorShares="validator.delegatorShares"
            :description="validator.description"
            :unbondingHeight="validator.unbondingHeight"
            :unbondingTime="validator.unbondingTime"
            :commissionRate="validator.commission.commissionRates.rate"
            :commissionMaxRate="validator.commission.commissionRates.maxRate"
            :commissionMaxChangeRate="validator.commission.commissionRates.maxChangeRate"
            :commissionUpdateTime="validator.commission.updateTime"
            :minSelfDelegation="validator.minSelfDelegation"

            :govStuffs="props.activeStore.globalGov"
          />
        </li></ul> 
        <h4>Active</h4>
        <h4>Inactive</h4>
        <p>Total claimable: {{ totalClaimable }}</p>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IStakingValidator } from 'jackal.js'
import { ref } from 'vue'
import type { Ref } from 'vue'

import ValidatorPanel from '@/components/Governance/ValidatorPanel.vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { ICoin, IMiner } from 'jackal.js/dist/interfaces'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[],
  jklBalance: Ref<string>,
  stakedTotal: Ref<string>,
  claimableTotal: Ref<string>,
  allDelegatorValidators: IStakingValidator[],
  allValidators: IStakingValidator[]
}

const data: IDataStore = {
  topBarElements: [],
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  stakedTotal: ref((Number(await props.activeStore.globalGov.getTotalStaked()) / 1000000).toLocaleString()),
  claimableTotal: ref(await props.activeStore.getTotalClaimableRewards()),
  allDelegatorValidators: await props.activeStore.globalGov.getAllDelegatorValidatorDetails(),
  allValidators: await props.activeStore.globalGov.getAllValidatorDetails('')
}

console.log('Data', data)

// Async functions (without parameters) relating to govHandler

async function calculateClaimableTotal () {
  const rewards = await props.activeStore.globalGov.getTotalRewards()
  console.log('aaa', rewards)
  const totalRewards = rewards.total.reduce((acc: number, coin: ICoin) => {
    acc += Number(coin.amount)
    return acc
  }, 0)
  console.log('ccc', (totalRewards / 1000000).toLocaleString())
  return (totalRewards / 1000000).toLocaleString()
}
const totalClaimable = await calculateClaimableTotal()

async function accessValidatorDetails (validatorAddress: string) {
  const result = await props.activeStore.globalGov.getValidatorDetails(validatorAddress)
  return result
}

async function claimingDelegatorRewards (validatorAddresses: string[]) {
  const validatorArray = (await props.activeStore.globalGov.claimDelegatorRewards(validatorAddresses)).map((val: IStakingValidator) => val.operatorAddress)
  return await props.activeStore.globalGov.claimDelegatorRewards(validatorArray)
}

</script>

<style lang="scss">
ul {
  list-style-type: none;
}
</style>
