<template>
  <td>
      <component
        v-if="props.meta.mine"
        :is="miscSvgList.starSolid"
      />
  </td>
  <td>{{ data.cleanName }}</td>
  <td>{{ displayPrice() }}</td>
  <td>
    <button
      v-if="!props.meta.mine"
      class="primary-btn"
      @click="buyRns"
    >
      Purchase
    </button>
  </td>
    <td>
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
        <transition name="fade" appear>
          <ul class="dropdown">
            <li
              v-if="props.meta.mine"
              class="dropdown-item"
              @click="delistRns"
            >
              <button type="button">
                <span>Unlist</span>
              </button>
            </li>
            <li
              v-else
              class="dropdown-item"
              @click="bidRns"
            >
              <button type="button">
                <span>Offer</span>
              </button>
            </li>
            <li
              v-for="(item, index) in data.menuItems"
              :key="index"
              class="dropdown-item"
              @click="callMenuFunc(item.func)"
            >
              <button type="button">
                <span>{{ item.label }}</span>
              </button>
            </li>
          </ul>
        </transition>
      </div>
    </td>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import { miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import { parseExpiration, toggleAria } from '@/helpers/util'
import type { IRnsExpandedForSaleItem } from 'jackal.js/dist/interfaces'

const props = defineProps<{
  activeStore: IPseudovuex,
  meta: IRnsExpandedForSaleItem,
  build: any
}>()

interface INameServiceMenuItem {
  label: string,
  func: string
}
interface IDataStore {
  menuItems: INameServiceMenuItem[],
  dropdownOpen: Ref<boolean>,
  cleanName: string
}

const data: IDataStore = {
  menuItems: [
    {
      label: 'Details',
      func: 'showDetails'
    }
  ],
  dropdownOpen: ref(false),
  cleanName: props.meta.name.replace('.jkl', '')
}

function displayPrice () {
  const nPrice = Number(props.meta.price.replace('ujkl', '')) / 1000000
  // TODO - make real numbers
  const usd = nPrice * .2
  return `${nPrice} | $${usd}`
}

async function formatExpiration () {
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function buyRns () {
  triggerLoadingEvent('Purchasing Listing')
  const msg = props.activeStore.globalRns.makeBuyMsg(data.cleanName)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function delistRns () {
  triggerLoadingEvent('Removing From Marketplace')
  const msg = props.activeStore.globalRns.makeDelistMsg(data.cleanName)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}

async function showDetails () {

}

async function callMenuFunc (funcName: string) {
  switch (funcName) {
    case 'showDetails':
      await showDetails()
      break
    default:
      console.error('Function Selection Error')
  }
}

function toggleOptions (target: any) {
  const table = document.getElementsByClassName('files-table')[0]
  data.dropdownOpen.value = toggleAria(table, target as Element)
}
</script>

<style lang="scss">
/* show/hide funtionality - the toggle and container must be direct siblings in that order */
/* to do - add js for aria-expanded attribute */
.disclosure-toggle {width:100%;}
.disclosure-toggle svg {max-width:50px; max-height:50px;text-transform:uppercase}
@media(max-width:1024px) {}

.disclosure-toggle:hover + .disclosure-container *,
.disclosure-toggle:focus + .disclosure-container *,
.disclosure-toggle[aria-expanded="true"] + .disclosure-container *,
.disclosure-container:hover * {display:initial}

.disclosure-container {opacity:0; transition: opacity 0s;}
.disclosure-container button {width:100%; text-align:left}
.disclosure-toggle:hover + .disclosure-container,
.disclosure-toggle:focus + .disclosure-container,
.disclosure-toggle[aria-expanded="true"] + .disclosure-container,
.disclosure-container:hover {opacity:1; transition: opacity .4s ease;}

.disclosure-container li,
.disclosure-container a {
    white-space: nowrap;
}

.disclosure-container {
    padding:1rem;
    border-radius: .5rem;
    z-index: 9;
    position: absolute;
    top: 0;
    left: calc(100% - 2px);
    background: var(--clr-box-bg);
}
[curr-mode=light] .disclosure-container {
  background:#fafafa;
  color:var(--clr-box-bg);
  border:thin solid #ccc;
}

.disclosure-container ul {
    padding: 0;
    margin: 0;
}
.disclosure-container li {
    list-style-type: none;
}
.disclosure-container li button {padding:.5rem }
.disclosure-container li svg {
    margin-right: .5rem;
}

/*
unlike a menu, this will not be hidden from screen readers
visual keyboard users will be able to see it with focus
mouse uses will have the hover state
*/
.tooltip-toggle {width:100%;}
.tooltip-toggle svg {width:50px; height:50px;}
.tooltip-toggle:hover > .tooltip-container,
.tooltip-toggle:focus > .tooltip-container {opacity:1; transition:.3s ease;}

.tooltip-container {
    white-space:nowrap;
    padding:1rem;
    border-radius: .5rem;
    z-index: 9;
    position: absolute;
    top: 0;
    left: 100%;
    background: var(--clr-box-bg);
    opacity:0;
}
[curr-mode=light] .tooltip-container {
  background:#fafafa;
  color:var(--clr-box-bg);
  border:thin solid #ccc;
 }

.tooltip-container .file-type {
    display: block;
    margin-bottom: .5rem;
}
</style>
