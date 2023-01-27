<template>
    <div class="card">
        <div>operatorAddress: {{ props.operatorAddress }}</div><br />
        <div>consensusPubkey: {{ props.consensusPubkey }}</div><br />
        <div>jailed: {{ props.jailed }}</div><br />
        <div>status: {{ props.status }}</div><br />
        <div>tokens: {{ props.tokens }}</div><br />
        <div>delegatorShares: {{ props.delegatorShares }}</div><br />
        <div>description: {{ props.description }}</div><br />
        <div>unbondingHeight: {{ props.unbondingHeight }}</div><br />
        <div>unbondingTime: {{ props.unbondingTime }}</div><br />
        <div>commissionRate: {{ props.commissionRate }}</div><br />
        <div>commissionMaxRate: {{ props.commissionMaxRate }}</div><br />
        <div>commissionMaxChangeRate: {{ props.commissionMaxChangeRate }}</div><br />
        <div>commissionUpdateTime: {{ props.commissionUpdateTime }}</div><br />
        <div>minSelfDelegation: {{ props.minSelfDelegation }}</div><br />
        <button
            class="primary-btn"
            @click="delegatingTokens(props.operatorAddress, 1)">
            Delegate
        </button>
        <button
            class="primary-btn"
            @click="accessDelegatorValidatorDetails(props.operatorAddress)">
            Access Delegator Validator Details
        </button>
        <div>Claimable: {{ claimable }}</div>
    </div>
</template>

<script setup lang="ts">
import type IValidatorDescription from 'jackal.js/dist/interfaces/IValidatorDescription';
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { IGovHandler } from 'jackal.js';

const props = defineProps<{ 
    operatorAddress: string,
    consensusPubkey: any,
    jailed: boolean,
    status: number,
    tokens: string,
    delegatorShares: string,
    description: IValidatorDescription,
    unbondingHeight: number,
    unbondingTime: Date,
    commissionRate: string,
    commissionMaxRate: string,
    commissionMaxChangeRate: string,
    commissionUpdateTime: Date,
    minSelfDelegation: string,

    govStuffs: IGovHandler
}>()

async function calculateClaimable (validatorAddress: string) {
  const rewards = await props.govStuffs.getRewards(validatorAddress)
  return (Number(rewards) / 1000000).toLocaleString()
}
const claimable = await calculateClaimable(props.operatorAddress)

async function accessDelegatorValidatorDetails (validatorAddress: string) {
  const result = await props.govStuffs.getDelegatorValidatorDetails(validatorAddress)
  return result
}

async function delegatingTokens (validatorAddress: string, amount: number) {
  const token = await props.govStuffs.delegateTokens(validatorAddress, amount)
  return token
}
</script>

<style lang="scss" >
.card {
  position:relative;
  text-align:left;
  padding:1rem;
  border-radius:.5rem;
  background:rgba(130,224,155, 0.2);
  color:var(--clr-gray-cadet);
  height:100%;
  line-height: 1;
  vertical-align: baseline;
}

.card div {
    margin: 5px 0;
}

.primary-btn{
  padding: .5rem 2rem;
  margin: 0.2rem;
  border-radius: .5rem;
  // border: 1px solid #040D21; in app.vue
  background-color: #258181;
  color: #FFFFFF;
  font-weight: bold;
  border:1px solid transparent;
}
.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}
</style>
