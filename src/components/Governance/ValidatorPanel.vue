<template>
    <div class="card">
        <div>operatorAddress: {{ props.operatorAddress }}</div><br />
        <div v-if="validatorDetailsNotHidden">
          <div>consensusPubkey: {{ validatorDetails.consensusPubkey }}</div><br />
          <div>status: {{ validatorDetails.status }}</div><br />
          <div>tokens: {{ validatorDetails.tokens }}</div><br />
          <div>description: {{ validatorDetails.description }}</div><br />
          <div>unbondingHeight: {{ validatorDetails.unbondingHeight }}</div><br />
          <div>unbondingTime: {{ validatorDetails.unbondingTime }}</div><br />
          <div>commissionRate: {{ validatorDetails.commissionRate }}</div><br />
          <div>commissionMaxRate: {{ validatorDetails.commissionMaxRate }}</div><br />
          <div>commissionMaxChangeRate: {{ validatorDetails.commissionMaxChangeRate }}</div><br />
          <div>commissionUpdateTime: {{ validatorDetails.commissionUpdateTime }}</div><br />
          <div>minSelfDelegation: {{ validatorDetails.minSelfDelegation }}</div><br />
        </div>
        <div v-else></div>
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
        <button
            class="primary-btn"
            @click="toggleValidatorDetails(validatorDetailsNotHidden)">
            Access Validator Details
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
    govStuffs: IGovHandler
}>()

interface ValidatorDetails {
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
}

let validatorDetails = <ValidatorDetails>{}

let validatorDetailsNotHidden: boolean = false

const toggleValidatorDetails = (validatorDetailsNotHidden: boolean) => {
  if (Object.keys(validatorDetails).length === 0) {
    console.log('Hi')
    accessValidatorDetails(props.operatorAddress)
  }
  console.log('Ho')

  console.log('rrtrtr', validatorDetails)

  validatorDetailsNotHidden = !validatorDetailsNotHidden
}

async function accessValidatorDetails (validatorAddress: string) {
  const result = await props.govStuffs.getValidatorDetails(validatorAddress)
  validatorDetails.operatorAddress = result.operatorAddress
  validatorDetails.consensusPubkey = result.consensusPubkey
  validatorDetails.jailed = result.jailed
  validatorDetails.status = result.status
  validatorDetails.tokens = result.tokens
  validatorDetails.delegatorShares = result.delegatorShares
  validatorDetails.description = result.description
  validatorDetails.unbondingHeight = result.unbondingHeight
  validatorDetails.unbondingTime = result.unbondingTime
  validatorDetails.commissionRate = result.commission.commissionRates.rate
  validatorDetails.commissionMaxRate = result.commission.commissionRates.maxRate
  validatorDetails.commissionMaxChangeRate = result.commission.commissionRates.maxChangeRate
  validatorDetails.commissionUpdateTime = result.commission.updateTime
  validatorDetails.minSelfDelegation = result.minSelfDelegation
}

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
