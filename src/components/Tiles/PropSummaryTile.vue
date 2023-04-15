<template>
  <li class="tile">
    <div
      class="tile-contents"
      @click="openDetails"
    >
      <h3>Proposal #{{ props.proposal.proposalId }}</h3>
      <h4>{{ data.title.value }}</h4>
      <ul class="proposalSummary">
        <!--      TODO - <li>Proposer: {{ props.proposal.proposer? }}</li>-->
        <li>Status: {{ props.proposal.status }}</li>
        <li v-if="props.proposal.status === 2">Voting Ends: {{ endingDate(props.proposal.votingEndTime) }}</li>
        <li v-else>Voting Ended: {{ endedDate(props.proposal.votingEndTime) }}</li>
      </ul>
    </div>
    <PropDetailsModal
      v-if="data.detailsOpen.value"
      :proposal="props.proposal"
      :title="data.title.value"
      :desc="data.description.value"
      @dismiss="closeDetails"
    />
  </li>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { IPropDetails } from 'jackal.js/dist/interfaces'
import PropDetailsModal from '@/components/Modals/PropDetailsModal.vue'

const props = defineProps<{ proposal: IPropDetails }>()

interface IDataStore {
  detailsOpen: Ref<boolean>,
  title: Ref<string>,
  description: Ref<string>
}

const data: IDataStore = {
  detailsOpen: ref(false),
  title: ref(''),
  description: ref('')
}

function escapeUnicode(str: string) {
  return [...str]
    .map(c => {
      // eslint-disable-next-line no-control-regex
      return /^[\x00-\x7F]$/.test(c)
        ? c
        : c.split('').map(a => {
          return '\\u' + a.charCodeAt(0)
            .toString(16)
            .padStart(4, '0')
        })
          .join('')
    })
    .join("");
}

function endingDate (end?: Date) {
  if (end) {
    const endStamp = new Date(end)
    return endStamp.toLocaleString('default', {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
      hour: 'numeric',
      minute: 'numeric'
    })
  } else {
    return '0000 00 00'
  }
}
function endedDate (end?: Date) {
  if (end) {
    const endStamp = new Date(end)
    return endStamp.toLocaleString('default', {
      year: 'numeric',
      month: 'long',
      day: '2-digit'
    })
  } else {
    return '0000 00 00'
  }
}

function openDetails () {
  console.log('openDetails')
  data.detailsOpen.value = true
}
function closeDetails () {
  data.detailsOpen.value = false
}
onMounted(() => {
  console.log('content')
  console.dir(props.proposal.content?.value)
  const text = new TextDecoder('utf-8').decode(props.proposal.content?.value)
    .substring(2)
    // eslint-disable-next-line no-control-regex
    .replace(/[^\x00-\x7F]/g, "")
  console.dir(text)
  const splitPoint = text.indexOf('#')
  data.title.value = text.substring(0, splitPoint).trim()
  data.description.value = text.substring(splitPoint). trim()
  try {
    // console.dir(escapeUnicode(text))
    // console.dir(encodeURIComponent(text))
  } catch (err) {
    console.log(err)
  }
})
</script>

<style lang="scss">

.rns-owned li.tile {
    position: relative;
    padding: 0;
    border: solid #3b4e6f;
}

.rns-owned h3 {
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

.rns-owned .disclosure-toggle {
    position: absolute;
    top: 2px;
    right: -6px;
    transform: rotate(90deg);
    color:var(--clr-white);
}

.rns-owned .primary-btn+.primary-btn {
    margin-left: 2px
}
</style>

