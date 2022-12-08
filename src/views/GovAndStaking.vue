<template>
  <div class="gov">
    <div class="topbar">
      <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    </div>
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
