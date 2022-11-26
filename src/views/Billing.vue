<template>
<div class="pricing-container" >
  <div class="month-yearly">
    <div class="toggle-btn">
      <p>  </p>
      <p>Monthly</p>
      <label class="switch">
      <input
        type="checkbox"
        ref="billedAnnually"
        @click="toggle"
        checked
      />
      <span class="slider round"></span>
      </label>
      <p>Annually</p>
    </div>
    <div class="r-align">
      <div class="token">
        <img class="token-icon" src="../assets/tokens/jkl_token_icon.png" />
        <div class="token-info">
          <p>Jackal</p>
          <p class="grey-text">{{ jklBalance }} JKL</p>
        </div>
      </div>
      <div id="app-wallet" class="wallet">
        <WalletIcon />
        <p class="grey-text">{{ activeStore.primaryRns }}</p>
      </div>
    </div>

    <!-- <div class="close-btn" @click="closeBtnClick">x</div> -->
  </div>
  <div class="pricing-content">
    <div class="option-column" v-for="(option, index) in pricingOptions" :key="index">
      <h3 class="option-name"> {{ option.name }} </h3>
      <h2 class="storage"> {{ option.storage }} </h2>
      <p class="price-tag"> {{ billedAnnually ? option.price : option.monthlyPrice }} </p>
      <p class="disclaimer" >{{ billedAnnually && option.price !== 'Free' ? 'billed annually' : '' }}</p>
      <button
      class="cta primary-btn"
      :class="option.name == 'BASIC' ? 'disabled' : ''"

      @click="checkBasic"
      >
      {{option.name == 'BASIC' ? 'Your Plan' : 'Get Started'}}</button>
      <p class="description"> {{ option.description }} </p>
      <div class="feature" v-for="(feature, i) in option.features" :key="i" >
        <!-- - {{ feature }} -->
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts">
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import { Options, Vue } from 'vue-class-component'
import PricingModule from '@/components/PricingModule.vue'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

@Options({
  components: {
    PricingModule,
    WalletIcon
  },
  props: {},
  data: () => ({
    activeStore: getStore() as IPseudovuex,
    jklBalance: 0,
    billedAnnually: '',
    showPricing: true,
    pricingOptions: [
      {
        name: 'BASIC',
        storage: '2GB',
        bytes: 2 * 1000 * 1000 * 1000,
        price: 'Free',
        monthlyPrice: 'Free',
        description: '2GB of storage to help you store of share a few files for a quick project.',
        features: ['Feature 1', 'Feature 2']
      },
      {
        name: 'ADVANCED',
        storage: '1TB',
        bytes: 1000 * 1000 * 1000 * 1000,
        price: '4JKL / month',
        monthlyPrice: '4JKL / month',
        description: 'Enough space for most individual users to conveniently store and share most of their documents and personal projects.',
        features: ['Feature 1', 'Feature 2', 'Feature 3']
      },
      {
        name: 'ELITE',
        storage: '5TB',
        bytes: 5 * 1000 * 1000 * 1000 * 1000,
        price: '20JKL / month',
        monthlyPrice: '20JKL / month',
        description: 'The ideal storage package for individuals needing to store and share larger media files such as videos, high-resolution photos, or audio files.',
        features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4']
      },
      {
        name: 'PRO',
        storage: '100TB',
        bytes: 100 * 1000 * 1000 * 1000 * 1000,
        price: '400JKL / month',
        monthlyPrice: '400JKL / month',
        description: 'The ultimate storage solution. Designed for those storing thousands of new files monthly. The 100TB package is perfect for professional photographers, videographers, digital editors, or keen amateurs looking to safeguard their work.',
        features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4']
      }
    ]
  }),
  methods: {
    checkBasic () {
      if (this.option.name !== 'BASIC') {
        this.click(this.option.bytes)
      }
    },
    toggle () {
      this.billedAnnually = this.$refs.billedAnnually.checked
    },
    closeBtnClick () {
      this.$emit('closePricing')
    },
    togglePricing(toggle: boolean) {
      this.showPricing = toggle
    },
    click(bytes : number) {
      console.log(bytes)
      this.activeStore.globalWallet.buyStorage(this.activeStore.globalWallet.getJackalAddress(), `${this.billedAnnually ? 432000 * 12 : 432000}`, `${bytes}`).then((r : any) => {
        console.log(r)
        this.triggerNotification('Storage Successfully Purchased', false)
      })
    },
    triggerNotification (message: string, error: boolean) {
      this.$emit('notification', {
        message,
        error
      })
    }
  },
  async mounted () {
    this.billedAnnually = this.$refs.billedAnnually.checked
    this.jklBalance = await this.activeStore.getJackalBalance()
  }
})
export default class Tagged extends Vue {}
</script>

<style scoped lang="scss">
.pricing-container {
  background:var(--app-background-color);;
  width: 100%;
  max-height: 100vh;
  padding-right: 20px;
  box-sizing: border-box;
}

.pricing-content {
  background:var(--app-background-color);;
  width: calc(100vw - 298px);
  padding: 0 20px;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-evenly;
  // grid-template-columns: repeat(1, 1fr);
  overflow-y: scroll;
  height: 100%;
}

.option-column {
  min-height: 500px;
  padding: 0rem 1rem;
  // border: 1px solid #cdcdcd6b;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 220px;
  height: fit-content;
}

.option-name {
  border: 1px solid var(--governance-staking-text-color);;
  padding: 3px 15px;
  border-radius: 12px;
}

.storage {
  margin-bottom: -15px;
}

.disclaimer{
  color: var(--governance-staking-text-color);
  // margin-top: -12px;
  font-size: 12px;
  min-height: 20px;
}

.description{
 font-size: 15px;
}

.cta {
  background: #078286;
  width: 80%;
  padding: 10px 20px;
  border-radius: 7px;
  text-align: center;
  margin: 1rem 0;
  cursor: pointer;
}

.basic-cta {
  background: var(--app-background-color);;
  border: 1px solid #078286

}

// Toggle Btn
.month-yearly{
  background:var(--app-background-color);;
   width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  // margin-top: 3rem;
  // border: 1px solid #cdcdcd6b;
  border-bottom: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.toggle-btn {
  display:flex;
  align-items: center;
  gap: 12px;
}

.close-btn {
  margin-top: -30px;
  margin-right: 9px;
  font-weight: 800;
  font-size: 20px;
  cursor: pointer;
}
.wallet {
  // background: #040D21;
  // border: 2px solid #19202E; both in App.vue for lightmode toggle
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 1rem;
}
.wallet-icon{
  margin-right: 1rem;
  display: flex;
  align-items: center;
}
.balances {
  padding: 1rem 2rem;
}

.token{
  display: flex;
  align-items: center;
  padding-right: 25px;
}
.token-icon{
  max-width: 30px;
  max-height: 30px;
  margin-right: 1rem;
}
.token-info{
  line-height: 10px;
}

.r-align {
  display: flex;
  flex-direction: row;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 23px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: .4s;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 15px;
  width: 15px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
}

input:checked + .slider {
  background-color: #078286;
}

input:focus + .slider {
  box-shadow: 0 0 1px #078286;
}

input:checked + .slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}
.slider.round {
  border-radius: 25px;
}
.slider.round:before {
  border-radius: 50%;
}

.disabled {
  cursor: default;
}

</style>
