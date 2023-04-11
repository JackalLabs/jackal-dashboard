<template>
  <li class="tile">
    <h3>
      <component :is="allSvgList.defaultValidator" />
      {{ props.validator.description.moniker }}
    </h3>
    <table
      class="files-table"
      v-if="validator.tokens"
    >
      <thead>
        <tr>
          <th scop="col">
            <span>Total Staked</span>
          </th>
          <th scop="col">
            <span>Available Rewards</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <span>{{ condenseLargeNumbers(props.validator.tokens) }}</span> $JKL
          </td>
          <td>
            <span>{{ condenseLargeNumbers(props.validator.tokens) }}</span> $JKL
          </td>
        </tr>
      </tbody>
    </table>
    <div class="tbd">
      <p>
        <span>Voting Power: {{ condenseLargeNumbers(props.validator.tokens) }} (1 of 100)</span>
      </p>
      <p>
        <span>Commission:
          {{
            (Number(props.validator.commission.commissionRates.rate) / 10000000000000000)
              .toLocaleString(undefined, { maximumFractionDigits: 2 })
          }}%
        </span>
      </p>
      <p>
        <span>Voting Rate?: tbd</span>
      </p>
    </div>
    <div v-outside="closeOptions" class="disclosure-container">
      <button
        type="button"
        class="disclosure-toggle menu"
        aria-controls=""
        aria-expanded="false"
        @click="openOptions($event.currentTarget)"
      >
        <component class="optionIcon" :is="miscSvgList['options']" />
      </button>
      <OptionsMenu
        v-if="data.dropdownOpen.value"
        :menuItems="activeMenuItems()"
        @selectFunc="callMenuFunc($event)"
      />
    </div>
  </li>
</template>

<script setup lang="ts">
import { allSvgList, miscSvgList } from '@/helpers/globals'
import type { IStakingValidator } from 'jackal.js'
import { ref } from 'vue'
import type { Ref } from 'vue'
import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import OptionsMenu from '@/components/OptionsMenu.vue'

const props = defineProps<{
  activeStore: IPseudovuex,
  validator: IStakingValidator
}>()

interface IDataStore {
  menuItems: IOptionsMenuItem[],
  dropdownOpen: Ref<boolean>
}

const data: IDataStore = {
  menuItems: [
    {
      label: 'Transfer',
      func: 'transferRns'
    },
    {
      label: 'Delete',
      func: 'deleteRns'
    }
  ],
  dropdownOpen: ref(false)
}

function activeMenuItems () {
  // if (props.meta.locked) {
  //   return data.sharedMenuItems
  // } else {
  //   const items: IOptionsMenuItem[] = [];
  //   (props.listed)
  //     ? items.push({ label: 'Unlist', func: 'delistRns' })
  //     : items.push({ label: 'List', func: 'listRns' })
  //   items.push(...data.sharedMenuItems, ...data.menuItems)
  //   return items
  // }
  return data.menuItems
}

async function callMenuFunc (funcName: string) {
  console.log('hit')
  switch (funcName) {
    case 'listRns':
      await listRns()
      break
    case 'delistRns':
      await delistRns()
      break
    case 'renewRns':
      await renewRns()
      break
    case 'manageRnsMeta':
      await manageRnsMeta()
      break
    case 'transferRns':
      await transferRns()
      break
    case 'deleteRns':
      await deleteRecord()
      break
    default:
      console.error('Function Selection Error')
  }
}

function condenseLargeNumbers (rawNumber: string | number) {
  const ujkl = 1000000
  const workingNumber = (Number(rawNumber) / ujkl)
  let final: number
  let denom: string
  switch (true) {
    case workingNumber >= 1000000:
      final = (workingNumber / 1000000)
      denom = 'm'
      break
    case workingNumber >= 1000:
      final = (workingNumber / 1000)
      denom = 'k'
      break
    default:
      final = workingNumber
      denom = ''
      break
  }
  return `${final.toLocaleString(undefined, { maximumFractionDigits: 2 })}${denom}`
}

async function calculateClaimable (validatorAddress: string) {
  const rewards = await props.govStuffs.getRewards(validatorAddress)
  return (Number(rewards) / 1000000).toLocaleString()
}
// const claimable = await calculateClaimable(props.operatorAddress)

async function accessDelegatorValidatorDetails (validatorAddress: string) {
  const result = await props.govStuffs.getDelegatorValidatorDetails(validatorAddress)
  return result
}

async function delegatingTokens (validatorAddress: string, amount: number) {
  const token = await props.govStuffs.delegateTokens(validatorAddress, amount)
  return token
}

function openOptions (target: any) {
  // toggleAriaExpanded(filesTable, target as Element)
  data.dropdownOpen.value = true
}
function closeOptions () {
  data.dropdownOpen.value = false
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
