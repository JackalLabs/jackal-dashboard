<template>
  <li class="tile">
    <div tabindex="0" role="button" class="tile-contents">
      <h3 v-if="data.title.value.length > 0" class="gov-prop-title">#{{ props.proposal.proposalId }} {{ data.title.value }}</h3>
      <h3 v-else class="gov-prop-title">Proposal #{{ props.proposal.proposalId }}</h3>
      <div
        class="disclosure-container"
      >
        <button
          aria-controls=""
          aria-expanded="false"
          class="disclosure-toggle"
          type="button"
          @click="openDetails()"
        >
          <component :is="miscSvgList['options']" class="optionIcon" />
        </button>
      </div>
      <ul class="proposalSummary">
        <!--      TODO - <li>Proposer: {{ props.proposal.proposer? }}</li>-->
        <li class="status">
          Status: <span>{{ propStatusMap[props.proposal.status.toString()] }}</span>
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
  import type { IPropDetails } from 'jackal.js'
  import PropDetailsModal from '@/components/Modals/PropDetailsModal.vue'
  import { miscSvgList, propStatusMap } from '@/helpers/globals'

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
    data.detailsOpen.value = true
  }

  function closeDetails() {
    data.detailsOpen.value = false
  }

  onMounted(() => {
    // console.log('content')
    // console.dir(props.proposal.content?.value)
    const text = new TextDecoder('utf-8')
      .decode(props.proposal.content?.value)
      .substring(2)
      // eslint-disable-next-line no-control-regex
      .replace(/[^\x00-\x7F]/g, '')
    // console.dir(text)
    const splitPoint = text.indexOf('#')
    data.title.value = text.substring(0, splitPoint).trim()
    data.description.value = text.substring(splitPoint).trim()
    console.dir(data.title.value)
    // console.dir(data.description.value)
    try {
      // console.dir(escapeUnicode(text))
      // console.dir(encodeURIComponent(text))
    } catch (err) {
      console.log(err)
    }
  })
</script>
<style lang="scss">
h3.gov-prop-title {
  width: 400px;
}
</style>
