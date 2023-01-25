<template>
  <div class="validator">
    <ValidatorAvatar :identity="props.details.description.identity" />
    <div class="name">
      <span>{{ props.details.description.moniker }}</span>
    </div>
    <p v-if="!props.hasDelegation" class="voting-power">
      {{ formatToken(info.tokens) }}
    </p>
    <p v-if="!props.hasDelegation" class="commission-rate">
      {{ (info.commission.commission_rates.rate * 100).toFixed(0) + '%' }}
    </p>

    <!-- My Validators -->
    <p v-if="props.hasDelegation" class="amount-staked">
      {{ (info.amount_staked / 1000000).toFixed(2) }}
    </p>
    <p v-if="props.hasDelegation" class="claimable-rewards">
      {{ (info.claimable_rewards / 1000000).toFixed(0) }}
    </p>

    <!-- Dropdown -->
    <button
      type="button"
      class="disclosure-toggle menu"
      aria-controls=""
      aria-expanded="false"
      @click="toggleOptions($event.currentTarget)"
    >
      <component class="optionIcon" :is="miscSvgList['options']" />
    </button>
    <div v-if="data.dropdownOpen.value" class="disclosure-container">
      <template v-if="props.hasDelegation">
        <transition name="fade" appear>
          <ul class="dropdown">
            <li
              v-for="(item, index) in data.smolDropDownItems"
              :key="index"
              class="dropdown-item"
              @click="callMenuFunc(item.func)"
            >
              <button type="button">
                <component :is="miscSvgList[item.svg]"/>
                <span> {{ item.label }} </span>
              </button>
            </li>
          </ul>
        </transition>
      </template>
      <template v-else>
        <transition name="fade" appear>
          <ul class="dropdown">
            <li
              v-for="(item, index) in data.dropDownItems"
              :key="index"
              class="dropdown-item"
              @click="callMenuFunc(item.func)"
            >
              <button type="button">
                <component :is="miscSvgList[item.svg]"/>
                <span> {{ item.label }} </span>
              </button>
            </li>
          </ul>
        </transition>
      </template>
    </div>
    <!-- Dropdown -->
<!--    <div-->
<!--      class="dropdown-container"-->
<!--      @mouseenter="toggleDropDown(true)"-->
<!--      @mouseleave="toggleDropDown(false)"-->
<!--    >-->
<!--      <component class="optionIcon" :is="svg.optionsIcon" />-->
<!--      <transition name="fade" appear>-->
<!--        <Dropdown-->
<!--          class="dropdown"-->
<!--          :items="delegatorValidator ? dropDownItems : smolDropDownItems"-->
<!--          :page="'governance'"-->
<!--          v-on="{ delegate, redelegate, undelegate }"-->
<!--          v-show="isOpen"-->
<!--        />-->
<!--      </transition>-->
<!--    </div>-->
    <!-- Dropdown -->
  </div>
</template>

<script setup lang="ts">
import { getStore } from '@/pseudovuex'

import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import DefaultValidatorIcon from '@/assets/svg/DefaultValidatorIcon.vue'

import Dropdown from '@/components/DropDown.vue'
import type { IStakingValidator } from 'jackal.js'
import { miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { ref } from 'vue'
import type { Ref } from 'vue'
import ValidatorAvatar from '@/components/Governance/ValidatorAvatar.vue'

const props = defineProps<{
  activeStore: IPseudovuex,
  details: IStakingValidator,
  hasDelegation: boolean
}>()

interface menuItem {
  name: string,
  func: string
}
interface IDataStore {
  avatarUrl: string,
  dropdownOpen: Ref<boolean>,
  dropDownItems: menuItem[],
  smolDropDownItems: menuItem[]
}

const data: IDataStore = {
  avatarUrl: '',
  dropdownOpen: ref(false),
  dropDownItems: [
    {
      name: 'Delegate',
      func: 'delegate'
    },
    {
      name: 'Redelegate',
      func: 'redelegate'
    },
    {
      name: 'Undelegate',
      func: 'undelegate'
    }
  ],
  smolDropDownItems: [
    {
      name: 'Delegate',
      func: 'delegate'
    },
    {
      name: 'Redelegate',
      func: 'redelegate'
    }
  ]
}

function toggleOptions(target: Element | null) {
  if (!target) return
  if (target.getAttribute('aria-expanded') === 'true'){
    target.setAttribute('aria-expanded', 'false')
    toggleDropDown(false)
  } else {
    target.setAttribute('aria-expanded', 'true')
    toggleDropDown(true)
  }
}
function toggleDropDown (status: boolean) {
  data.dropdownOpen.value = status
}
async function callMenuFunc (funcName: string) {
  console.log('hit')
  switch (funcName) {
    case 'downloadFile':
      await downloadFile()
      break
    case 'deleteFile':
      await deleteFile()
      break
    default:
      console.error('Function Selection Error')
  }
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
    'delegatorValidator'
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
