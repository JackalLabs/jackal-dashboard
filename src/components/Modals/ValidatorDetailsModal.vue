<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="validator-details-modal-header"
        class="validator-details-modal box"
        role="dialog"
      >
        <!--        TODO - add validator logo-->
        <h2 id="validator-details-modal-header">
          {{ props.validator.description.moniker }}
        </h2>
        <ul>
          <li>Website: {{ props.validator.description.website }}</li>
          <li>
            Contact:
            {{ props.validator.description.securityContact }}
          </li>
          <!--          TODO - <li> Uptime: {{  }} </li> -->
          <li>
            Bonded Tokens:
            {{ condenseLargeNumbers(props.validator.tokens) }} $JKL
          </li>
          <li>Commission Rate: {{ parseCommission() }}%</li>
          <!--          TODO - <li> Voting Rate: {{  }} </li> -->
        </ul>
        <p>About: {{ props.validator.description.details }}</p>
        <ul>
          <li>
            Status: {{ validatorStatusMap[props.validator.status]
            }}<span v-if="props.validator.jailed"> (JAILED)</span>
          </li>
          <template v-if="props.validator.status !== 3">
            <li>Unbond Height: {{ props.validator.unbondingHeight }}</li>
            <li>
              Unbond Time:
              {{ props.validator.unbondingTime.toLocaleString() }}
            </li>
          </template>
        </ul>
        <div class="button-bar">
          <button class="primary-btn" @click="props.func()">Close</button>
        </div>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import type { IStakingValidatorStaked } from '@jackallabs/jackal.js'
  import { condenseLargeNumbers } from '@/helpers/util'
  import { validatorStatusMap } from '@/helpers/globals'

  const props = defineProps<{
    validator: IStakingValidatorStaked
    func: any
  }>()

  function parseCommission() {
    const rate = Number(props.validator.commission.commissionRates.rate)
    return (rate / 10000000000000000).toLocaleString(undefined, {
      maximumFractionDigits: 2
    })
  }
</script>

<style lang="scss" scoped>
  /* roy todo move this somewhere */
  .button-bar {
    display: block;
    text-align: right;
  }

  .button-bar .primary-btn {
    display: inline-block;
  }
</style>
