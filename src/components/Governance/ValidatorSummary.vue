<template>
  <td>
<!--    validator icon here-->
  </td>
  <td>
    {{ props.validator.description.moniker }}
  </td>
  <td>
    {{ props.validator.tokens }}
  </td>
  <td>
    {{ props.validator.delegatorShares }}
<!--my delegation/claimable goes here-->
<!--    Claimable: {{ claimable }}-->
  </td>
  <td>
    <button
      type="button"
      class="disclosure-toggle menu"
      aria-controls=""
      aria-expanded="false"
      @click="toggleOptions($event.currentTarget)"
    >
      <component class="optionIcon" :is="miscSvgList.options" />
    </button>
    <div v-if="data.dropdownOpen.value" class="disclosure-container">
      <transition name="fade" appear>
        <ul class="dropdown">
          <li>
            <button
              type="button"
              @click="xxx"
            >
              <span>Delegate</span>
            </button>
          </li>
          <template v-if="true">
            <li>
              <button
                type="button"
                @click="xxx"
              >
                <span>Redelegate</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                @click="xxx"
              >
                <span>Undelegate</span>
              </button>
            </li>
          </template>
        </ul>
      </transition>
    </div>
  </td>
</template>

<script setup lang="ts">
import { miscSvgList } from '@/helpers/globals'
import type { IGovHandler, IStakingValidator } from 'jackal.js'
import { toggleAriaExpanded } from '@/helpers/util'
import { ref } from 'vue'
import type { Ref } from 'vue'

const props = defineProps<{
  govStuffs: IGovHandler,
  validator: IStakingValidator
}>()

interface IDataStore {
  dropdownOpen: Ref<boolean>
}

const data: IDataStore = {
  dropdownOpen: ref(false)
}

function toggleOptions (target: any) {
  const table = document.getElementsByClassName('files-table')[0]
  data.dropdownOpen.value = toggleAriaExpanded(table, target as Element)
}

function xxx () {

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
