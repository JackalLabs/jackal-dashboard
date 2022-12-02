<template>
  <div class="validator">
    <ValidatorAvatar :identity="details.description.identity" />
    <div class="name">
      <span>{{ details.description.moniker }}</span>
    </div>
    <p v-if="!myValidator" class="voting-power">
      {{ formatToken(info.tokens) }}
    </p>
    <p v-if="!myValidator" class="commission-rate">
      {{ (info.commission.commission_rates.rate * 100).toFixed(0) + '%' }}
    </p>

    <!-- My Validators -->
    <p v-if="myValidator" class="amount-staked">
      {{ (info.amount_staked / 1000000).toFixed(2) }}
    </p>
    <p v-if="myValidator" class="claimable-rewards">
      {{ (info.claimable_rewards / 1000000).toFixed(0) }}
    </p>

    <!-- Dropdown -->
    <div
      class="dropdown-container"
      @mouseenter="toggleDropDown(true)"
      @mouseleave="toggleDropDown(false)"
    >
      <component class="optionIcon" :is="svg.optionsIcon" />
      <transition name="fade" appear>
        <Dropdown
          class="dropdown"
          :items="myValidator ? dropDownItems : smolDropDownItems"
          :page="'governance'"
          v-on="{ delegate, redelegate, undelegate }"
          v-show="isOpen"
        />
      </transition>
    </div>
    <!-- Dropdown -->
  </div>
</template>

<script setup lang="ts">
import { getStore } from '@/pseudovuex'

import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import DefaultValidatorIcon from '@/assets/svg/DefaultValidatorIcon.vue'

import Dropdown from '@/components/DropDown.vue'
import { IStakingValidator } from 'jackal.js/dist/interfaces'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { PropType } from 'vue'
import ValidatorAvatar from '@/components/Governance/ValidatorAvatar.vue'

defineProps({
  details: { type: Object as unknown as PropType<IStakingValidator>, required: true },
  hasDelegation: { type: Boolean, required: true }
})

const emit = defineEmits(['pick'])

const activeStore: IPseudovuex = await getStore()
const data = {
  masterBroadcaster: '',
  avatarUrl: '',
  isOpen: false,
  svg: {
    optionsIcon: OptionsIcon
  },
  dropDownItems: [
    {
      name: 'Delegate',
      action: 'delegate'
    },
    {
      name: 'Redelegate',
      action: 'redelegate'
    },
    {
      name: 'Undelegate',
      action: 'undelegate'
    }
  ],
  smolDropDownItems: [
    {
      name: 'Delegate',
      action: 'delegate'
    },
    {
      name: 'Redelegate',
      action: 'redelegate'
    }
  ]
}

function fetchKeybaseImage (identity: string): Promise<string> {
  return fetch(
    `https://keybase.io/_/api/1.0/user/lookup.json?key_suffix=${identity}&fields=pictures`
  )
    .then(res => res.json())
    .then(res => res.them[0]?.pictures.primary.url || '')
    .catch(err => {
      console.warn(err)
      return ''
    })
  // try {
  //   const res = await fetch(
  //     `https://keybase.io/_/api/1.0/user/lookup.json?key_suffix=${identity}&fields=pictures`
  //   )
  //   return await res.json()
  // } catch (error) {
  //   await new Promise((resolve) => setTimeout(resolve, 1000))
  //   keybase(identity)
  // }
}

@Options({
  props: [
    'info',
    'myValidator'
  ],
  components: {
    Dropdown,
    DefaultValidatorAvatar: DefaultValidatorIcon
  },
  data: () => ({
    activeStore: getStore() as IPseudovuex,
    masterBroadcaster: '',
    avatarUrl: '',
    isOpen: false,
    svg: {
      optionsIcon: OptionsIcon
    },
    dropDownItems: [
      {
        name: 'Delegate',
        action: 'delegate'
      },
      {
        name: 'Redelegate',
        action: 'redelegate'
      },
      {
        name: 'Undelegate',
        action: 'undelegate'
      }
    ],
    smolDropDownItems: [
      {
        name: 'Delegate',
        action: 'delegate'
      },
      {
        name: 'Redelegate',
        action: 'redelegate'
      }
    ]
  }),
  mounted() {
    this.initial()
    console.log('info ->', this.info)
  },
  methods: {
    async initial() {
      // Get Avatar
      const identity = this.info.description.identity
      if (identity) {
        // fetch avatar from keybase
        let promise = Promise.resolve()
        promise = promise.then(
          () =>
            new Promise((resolve) => {
              this.avatar(identity, resolve)
            })
        )
      }
    },
    async delegate() {
      // todo: make a popup asking for delegate amount
      const delegateAmount =
        (await prompt('How much JKL do you want to delegate:')?.trim()) || 1
      if (Number(delegateAmount) > 0) {
        if (!this.activeStore?.globalGov || !this.activeStore?.globalWallet) throw new Error()
        const validatorArr = await Promise.all(this.myValidators.map(async (validator: IStakingValidator) => validator.operatorAddress))
        return await this.activeStore.globalGov.delegateTokens(
          this.activeStore.globalWallet.getJackalAddress(),
          this.info.operator_address,
          delegateAmount
        )
      } else {
        // do nothing
      }
    },
    avatar(identity: any, resolve: any) {
      keybase(identity).then((d) => {
        resolve()
        if (Array.isArray(d.them) && d.them.length > 0) {
          const pic = d.them[0].pictures.primary.url
          this.avatarUrl = pic
        }
      })
    },
    formatToken(amount: any) {
      const math = Number(amount / 1000000).toFixed(0)
      return math.toLocaleString()
    },
    toggleDropDown(status: boolean) {
      this.isOpen = status
    }
  }
})
export default class Validator extends Vue {}
</script>

<style scoped>
.validator {
  display: grid;
  grid-template-columns: 80px auto 180px 90px 50px;
  align-items: center;
  height: 60px;
  width: 100%;
  padding-right: 12px;
  border-radius: 12px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0);
}
.validator:hover {
  background-color: #0b152c;
  border-style: solid;
  border-width: 1px;
  border-color: #172138;
  color: white;
}
.validator .name {
  margin-left: 10px;
}
.validator img,
.validator svg {
  margin: 0 auto;
  max-width: 40px;
  border-radius: 12px;
}
.voting-power,
.commission-rate {
  font-size: 14px;
}

.dropdown-container {
  position: relative;
  display: flex;
  align-items: center;
}

.fade-enter-active {
  transition: all 0.3s ease-out;
}
.fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}
.fade-enter-from,
.fade-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
</style>
