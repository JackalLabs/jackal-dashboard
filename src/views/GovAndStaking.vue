<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="topBarElements" />
    <div class="main-container">
      <main>
        <h1>Staking</h1>
        <ul class="tiles">
          <li class="tile">
            <StakingPanel
              :panel-label="'Total Staked'"
              :jkl-amount="38172.62"
            />
          </li>
          <li class="tile">
            <StakingPanel
              :panel-label="'Available to Stake'"
              :jkl-amount="11123.45"
              :button-label="'Stake'"
            />
          </li>
          <li class="tile">
            <StakingPanel
              :panel-label="'Claimable Rewards'"
              :jkl-amount=".12345"
              :button-label="'Claim'"
            />
          </li>
        </ul>
      </main>
    </div>
  </div>
</template>


<script setup lang="ts">
import { IStakingValidator } from 'jackal.js'
import { onMounted, ref, Ref } from 'vue'

// import Validator from '@/components/Governance/ValidatorSummary.vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type ICoin from '@/interfaces/ICoin'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  jklBalance: Ref<string>,
  stakedTotal: Ref<string>,
  claimableTotal: Ref<string>,
  myValidators: Ref<IStakingValidator[]>,
  allValidators: IStakingValidator[]
}

const data: IDataStore = {
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  stakedTotal: ref((Number(await props.activeStore.globalGov.getTotalStaked()) / 1000000).toLocaleString()),
  claimableTotal: ref(await props.activeStore.getTotalClaimableRewards()),
  myValidators: ref(await props.activeStore.globalGov.getDelegatedValidators()),
  allValidators: await props.activeStore.globalGov.getAllValidatorDetails('')
}

async function claimRewardsClick () {
  const validatorArr = (await props.activeStore.globalGov.getMyValidators()).map((val: IStakingValidator) => val.operatorAddress)
  return await props.activeStore.globalGov.claimDelegatorRewards(validatorArr)
}
async function calculateClaimableTotal () {
  const rewards = await props.activeStore.globalGov.getTotalRewards()
  const totalRewards = rewards.total.reduce((acc: number, coin: ICoin) => {
    acc += Number(coin.amount)
    return acc
  }, 0)
  return (totalRewards / 1000000).toLocaleString()
}
</script>

<style lang="scss"></style>
