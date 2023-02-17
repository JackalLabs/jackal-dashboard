<template>
  <td>
<!--Available Offers Icon/Button-->
<!--    <button-->
<!--      v-if="offers"-->
<!--      class="primary-btn"-->
<!--      @click="reviewOffers"-->
<!--    >-->
<!--      <component-->
<!--        :is="miscSvgList.offers"-->
<!--      />-->
<!--    </button>-->
  </td>
  <td>{{ props.meta.name }}</td>
  <td>{{ data.expiration }}</td>
  <td>
<!--    Not sure what we are doing with the space yet-->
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
            <template v-if="!props.meta.locked">
              <li
                v-if="!props.listed"
                @click="listRns"
              >
                <button type="button">
                  <span>List</span>
                </button>
              </li>
              <li
                v-else
                @click="delistRns"
              >
                <button type="button">
                  <span>Unlist</span>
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
            </template>
            <li
              v-for="(item, index) in data.sharedMenuItems"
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
import type { IRnsOwnedItem } from 'jackal.js/dist/interfaces'
import { toggleAria } from '@/helpers/util'
import type { IRnsRecordItem } from 'jackal.js/dist/interfaces'

const props = defineProps<{
  activeStore: IPseudovuex,
  listed: boolean,
  meta: IRnsOwnedItem,
  build: any
}>()

interface INameServiceMenuItem {
  label: string,
  func: string
}
interface IDataStore {
  menuItems: INameServiceMenuItem[],
  sharedMenuItems: INameServiceMenuItem[],
  dropdownOpen: Ref<boolean>,
  expiration: string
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
  sharedMenuItems: [
    {
      label: 'Renew',
      func: 'renewRns'
    },
    {
      label: 'Manage',
      func: 'manageRnsMeta'
    }
  ],
  dropdownOpen: ref(false),
  expiration: await formatExpiration()
}

async function formatExpiration () {
  // const chainData = await props.activeStore.globalAbci.getBlockInfo()
  return props.meta.expires.toString()
  // return parseExpiration()
}

async function listRns () {
  const ujklPrice = Number(prompt('Enter Sell Price'))
  if (!ujklPrice) {
    triggerAlertsEvent('RNS Listing Cancelled', true)
    return
  }
  triggerLoadingEvent('Listing RNS Address On Marketplace')
  const jklPrice = ujklPrice * 1000000
  const msg = props.activeStore.globalRns.makeListMsg(props.meta.name, `${jklPrice}ujkl`)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
  // TODO make add conditional to success
}
async function delistRns () {
  triggerLoadingEvent('Removing From Marketplace')
  const msg = props.activeStore.globalRns.makeDelistMsg(props.meta.name)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}
async function renewRns () {
  triggerAlertsEvent('Renewals Coming Soon', false)
}
async function transferRns () {
  const receiver = prompt('Enter RNS Recipient')
  if (!receiver) {
    triggerAlertsEvent('Transfer Cancelled', true)
    return
  }
  triggerLoadingEvent(`Sending ${props.meta.name} to ${receiver}`)
  const msg = props.activeStore.globalRns.makeTransferMsg(props.meta.name, receiver)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}
async function deleteRecord () {
  triggerLoadingEvent('Deleting RNS Address')
  const msg = props.activeStore.globalRns.makeDelRecordMsg(props.meta.name)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}
async function acceptBid (rns: string, from: string) {
  triggerLoadingEvent('Accepting Offer', true)
  const msg = props.activeStore.globalRns.makeAcceptBidMsg(rns, from)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await props.build()
}
async function addRecord (recordValues: IRnsRecordItem) {
  triggerLoadingEvent('TBD')
  const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}
async function reviewOffers () {

}

async function callMenuFunc (funcName: string) {
  console.log('hit')
  switch (funcName) {
    case 'renewRns':
      await renewRns()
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
