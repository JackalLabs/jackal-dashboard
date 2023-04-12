<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="validator-details-modal">
<!--        TODO - add validator logo-->
        <h4>{{ props.validator.description.moniker }}</h4>
        <p>
          Website: {{ props.validator.description.website }}
          Contact: {{ props.validator.description.securityContact }}
<!--          TODO - Uptime: {{  }}-->
          Bonded Tokens: {{ condenseLargeNumbers(props.validator.tokens) }} $JKL
          Commission Rate: {{ parseCommission() }}%
<!--          TODO - Voting Rate: {{  }}-->
        </p>
        <p>
          About: {{ props.validator.description.details }}
        </p>
        <p>
          Status: {{ props.validator.status }}<span v-if="props.validator.jailed"> (JAILED)</span>
          <template v-if="props.validator.unbondingHeight > 0">
            Unbond Height: {{ props.validator.unbondingHeight }}
            Unbond Time: {{ props.validator.unbondingTime.toLocaleString() }}
          </template>
        </p>
        <button class="primary-btn" @click="props.func()">Close</button>
      </div>
    </template>
  </PopupModal>
</template>

<script setup lang="ts">
import type { IStakingValidatorStaked } from 'jackal.js/dist/interfaces'
import { condenseLargeNumbers } from 'src/helpers/util'

const props = defineProps<{
  validator: IStakingValidatorStaked,
  func: any
}>()

function parseCommission () {
  const rate = Number(props.validator.commission.commissionRates.rate)
  return (rate / 10000000000000000).toLocaleString(undefined, { maximumFractionDigits: 2 })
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
