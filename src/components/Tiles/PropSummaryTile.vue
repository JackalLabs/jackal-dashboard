<template>
  <li class="tile">
    <div class="tile-contents" @click="openDetails">
      <h3>Proposal #{{ props.proposal.proposalId }}</h3>
      <h4>{{ data.title.value }}</h4>
      <ul class="proposalSummary">
        <!--      TODO - <li>Proposer: {{ props.proposal.proposer? }}</li>-->
        <li class="status">
          Status: <span>{{ props.proposal.status }}</span>
        </li>
        <li v-if="props.proposal.status === 2" class="votingEnds">
          Voting Ends:
          {{ endingDate(props.proposal.votingEndTime) }}
        </li>
        <li v-else class="votingEnded">
          Voting Ended:
          <span>{{ endedDate(props.proposal.votingEndTime) }}</span>
        </li>
      </ul>
    </div>
    <PropDetailsModal
      v-if="data.detailsOpen.value"
      :desc="data.description.value"
      :proposal="props.proposal"
      :title="data.title.value"
      @dismiss="closeDetails"
    />
  </li>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { onMounted, ref } from 'vue'
  import type { IPropDetails } from 'jackal.js/dist/interfaces'
  import PropDetailsModal from '@/components/Modals/PropDetailsModal.vue'

  const props = defineProps<{ proposal: IPropDetails }>()

  interface IDataStore {
    detailsOpen: Ref<boolean>
    title: Ref<string>
    description: Ref<string>
  }

  const data: IDataStore = {
    detailsOpen: ref(false),
    title: ref(''),
    description: ref('')
  }

  function escapeUnicode(str: string) {
    return [...str]
      .map((c) => {
        // eslint-disable-next-line no-control-regex
        return /^[\x00-\x7F]$/.test(c)
          ? c
          : c
              .split('')
              .map((a) => {
                return '\\u' + a.charCodeAt(0).toString(16).padStart(4, '0')
              })
              .join('')
      })
      .join('')
  }

  function endingDate(end?: Date) {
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

  function endedDate(end?: Date) {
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

  function openDetails() {
    console.log('openDetails')
    data.detailsOpen.value = true
  }

  function closeDetails() {
    data.detailsOpen.value = false
  }

  onMounted(() => {
    console.log('content')
    console.dir(props.proposal.content?.value)
    const text = new TextDecoder('utf-8')
      .decode(props.proposal.content?.value)
      .substring(2)
      // eslint-disable-next-line no-control-regex
      .replace(/[^\x00-\x7F]/g, '')
    console.dir(text)
    const splitPoint = text.indexOf('#')
    data.title.value = text.substring(0, splitPoint).trim()
    data.description.value = text.substring(splitPoint).trim()
    try {
      // console.dir(escapeUnicode(text))
      // console.dir(encodeURIComponent(text))
    } catch (err) {
      console.log(err)
    }
  })
</script>
<style lang="scss"></style>
