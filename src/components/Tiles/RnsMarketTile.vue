<template>
  <li class="tile">
    <h3>{{ data.cleanName }}</h3>
    <div>
      <!--      Top Line-->
      <div class="flags">
        <component
          v-if="props.meta.mine"
          :is="miscSvgList.starSolid"
        />
      </div>
      <div class="disclosure-container" v-outside="closeOptions">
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
      <!--      End Top Line-->
      <!--      TODO - Roy this should be an h3, but that forces it to all caps-->

      <p>Expires: {{ formatExpiration() }}</p>
      <hr />
      <p>Price: {{ displayPrice() }}</p>
      <template
        v-if="!props.meta.mine"
      >
        <button
          class="primary-btn"
          @click="buyRns"
        >
          Buy Now
        </button>
        <button
          class="primary-btn"
          @click="bidRns"
        >
          Make Offer
        </button>
      </template>

    </div>
  </li>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'
import { miscSvgList } from '@/helpers/globals'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import OptionsMenu from '@/components/OptionsMenu.vue'
import type { IOracleFeed, IRnsExpandedForSaleItem } from 'jackal.js/dist/interfaces'
import { parseExpiration } from '@/helpers/util'

const props = defineProps<{
  activeStore: IPseudovuex,
  meta: IRnsExpandedForSaleItem,
  build: any,
  jklPrice: number
}>()

interface IDataStore {
  menuItems: IOptionsMenuItem[],
  dropdownOpen: Ref<boolean>,
  cleanName: string,
}

const data: IDataStore = {
  menuItems: [
    {
      label: 'Details',
      func: 'showDetails'
    }
  ],
  dropdownOpen: ref(false),
  cleanName: props.meta.name.replace('.jkl', ''),
}

function activeMenuItems () {
  if (props.meta.mine) {
    return [{ label: 'Unlist', func: 'delistRns' }, ...data.menuItems]
  } else {
    return data.menuItems
  }
}

async function callMenuFunc (funcName: string) {
  console.log('hit')
  switch (funcName) {
    case 'delistRns':
      await delistRns()
      break
    case 'showDetails':
      await showDetails()
      break
    default:
      console.error('Function Selection Error')
  }
}

function displayPrice () {
  const nPrice = Number(props.meta.price.replace('ujkl', '')) / 1000000
  const usd = nPrice * props.jklPrice
  const displayNPrice = nPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })
  const displayUsd = usd.toLocaleString(undefined, { maximumFractionDigits: 2 })
  return `${displayNPrice} $JKL | ~${displayUsd} $USD`
}

function formatExpiration () {
  return parseExpiration(0)
}

async function bidRns () {
  const ujklPrice = Number(prompt('Enter Offer Price'))
  if (!ujklPrice) {
    triggerAlertsEvent('Offer Cancelled', true)
    return
  }
  triggerLoadingEvent('Submitting Offer')
  const jklPrice = ujklPrice * 1000000
  const msg = props.activeStore.globalRns.makeBidMsg(data.cleanName, `${jklPrice}ujkl`)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function buyRns () {
  triggerLoadingEvent('Purchasing Listing')
  const msg = props.activeStore.globalRns.makeBuyMsg(data.cleanName)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}

async function cancelBidRns () {
  triggerLoadingEvent('Cancelling Offer')
  const msg = props.activeStore.globalRns.makeCancelBidMsg(data.cleanName)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function delistRns () {
  triggerLoadingEvent('Removing From Marketplace')
  const msg = props.activeStore.globalRns.makeDelistMsg(data.cleanName)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}

function openOptions (target: any) {
  // toggleAriaExpanded(filesTable, target as Element)
  data.dropdownOpen.value = true
}
function closeOptions () {
  data.dropdownOpen.value = false
}

function manageRnsMeta () {}
function viewMarketDetails () {}
function reviewOffers () {}
function showDetails () {}
</script>

<style lang="scss">
.rns-market li.tile {
    position: relative;
    padding: 0;
    border: solid #3b4e6f;
}

.rns-market h3 {
    text-transform: none;
    line-height: 1;
    margin: 0;
    padding: .5rem 2rem .25rem .75rem;
    text-align: left;
    hyphens: auto;
    background: #3b4e6f;
    border-top-left-radius: .25em;
    border-top-right-radius: .25em .5em;
    overflow: hidden;
    line-height: 1;
    color: var(--clr-white);
    min-height: 2.35em;
}

.rns-market .disclosure-toggle {
    position: absolute;
    top: 2px;
    right: -6px;
    transform: rotate(90deg);
    color:var(--clr-white);
}
.rns-market .primary-btn {margin-bottom:.5em;}
.rns-market .primary-btn+.primary-btn {
    margin-left: 2px
}

</style>
