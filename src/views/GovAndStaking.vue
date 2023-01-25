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
        <h4>Active</h4>
        <h4>Inactive</h4>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IStakingValidator } from 'jackal.js'
import { ref } from 'vue'
import type { Ref } from 'vue'

// import Validator from '@/components/Governance/ValidatorSummary.vue'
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
  allDelegatorValidators: Ref<IStakingValidator[]>,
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

console.log('Test', accessAllDelegatorValidatorDetails())

// Async functions relating to govHandler

async function calculateClaimableTotal () {
  const rewards = await props.activeStore.globalGov.getTotalRewards()
  const totalRewards = rewards.total.reduce((acc: number, coin: ICoin) => {
    acc += Number(coin.amount)
    return acc
  }, 0)
  return (totalRewards / 1000000).toLocaleString()
}

async function calculateClaimable (validatorAddress: string) {
  const rewards = await props.activeStore.globalGov.getRewards(validatorAddress)
  return (Number(rewards) / 1000000).toLocaleString()
}

async function calculateStakedTotal () {
  const stakes = await props.activeStore.globalGov.getTotalStaked()
  return (stakes / 1000000).toLocaleString()
}

async function accessDelegatorValidatorDetails (validatorAddress: string) {
  const result = await props.activeStore.globalGov.getDelegatorValidatorDetails(validatorAddress)
  return result
}

async function accessAllDelegatorValidatorDetails () {
  const result = await props.activeStore.globalGov.getAllDelegatorValidatorDetails()
  return await result
}

async function accessValidatorDetails (validatorAddress: string) {
  const result = await props.activeStore.globalGov.getValidatorDetails(validatorAddress)
  return result
}

async function accessAllValidatorDetails (status: string) {
  const result = await props.activeStore.globalGov.getAllValidatorDetails(status)
  return result
}

async function claimingDelegatorRewards (validatorAddress: string[]) {
  const validatorArr = (await props.activeStore.globalGov.claimDelegatorRewards(validatorAddress)).map((val: IStakingValidator) => val.operatorAddress)
  return await props.activeStore.globalGov.claimDelegatorRewards(validatorArr)
}

async function delegatingTokens (validatorAddress: string, amount: number) {
  const token = await props.activeStore.globalGov.delegateTokens(validatorAddress, amount)
  return token
}

</script>

<style lang="scss"></style>
