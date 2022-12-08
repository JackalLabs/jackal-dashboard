<template>
  
<ul class="tiles"><li>
      <StakingPanel
      :panel-label="'Total Staked'"
      :jkl-amount="38172.62"
      />
    </li><li>
      <StakingPanel
      :panel-label="'Available to Stake'"
      :jkl-amount="11123.45"
      :button-label="'Stake'"
      />
    </li><li>
      <StakingPanel
      :panel-label="'Claimable Rewards'"
      :jkl-amount=".12345"
      :button-label="'Claim'"
      />
      </li>
    </ul>
</template>


<script setup lang="ts">
import { IStakingValidator } from 'jackal.js'

import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type ICoin from '@/interfaces/ICoin'
// import Validator from '@/components/Governance/ValidatorSummary.vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import SettingsSvg from '@/assets/svg/SettingsIcon.vue'
import { getStore } from '@/pseudovuex'
import { onMounted } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  jklBalance: string,
  stakedTotal: string,
  claimableTotal: string,
  myValidators: IStakingValidator[],
  allValidators: IStakingValidator[],
  svg: {
    settings: typeof SettingsSvg
  }
}

const data: IDataStore = {
  jklBalance: await props.activeStore.getJackalBalance(),
  stakedTotal: (Number(await props.activeStore.globalGov.getTotalStaked()) / 1000000).toLocaleString(),
  claimableTotal: await props.activeStore.getTotalClaimableRewards(),
  myValidators: await props.activeStore.globalGov.getDelegatedValidators(),
  allValidators: await props.activeStore.globalGov.getAllValidatorDetails(''),
  svg: {
    settings: SettingsSvg
  }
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

<style scoped lang="scss">
// .template-container-cols-col {
//   flex:0 0 31%;
//   width:31%;
//   padding:.25rem;
//   margin-bottom:2rem;
//   min-height:158px;
//   border-radius: 25px;
//   padding: 1rem 1rem;
//   display: flex;
//   flex-direction: column;
//   color: rgba(255,255,255,.8);
//   background:rgba(240,158,088, 0.2);
//   font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//   font-size:18px;
//   font-weight:400;
//   min-height:131px;
//   border-radius: 1.25rem;
//   position: relative;
// }

</style>
