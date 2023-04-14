<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="prop-details-modal">
        <div v-outside="dismiss">
          <h3>#{{ props.proposal.proposalId }}</h3>
          <button @click="dismiss">
            <component :is="miscSvgList.cancel" />
          </button>
          <ul class="proposalDetails">
            <!--      TODO - <li>Proposer: {{ props.proposal.proposer? }}</li>-->
            <h4>{{ props.title }}</h4>
            <li>Status: {{ props.proposal.status }}</li>
            <li v-if="props.proposal.status === 2">Voting Ends: {{ props.proposal.votingEndTime }}</li>
            <li v-else>Voting Ended: {{ props.proposal.votingEndTime }}</li>
          </ul>
          <p>
            <Markdown :source="props.desc" />
          </p>
        </div>
      </div>
    </template>
  </PopupModal>
</template>

<script setup lang="ts">
import type { IPropDetails } from 'jackal.js/dist/interfaces'
import PopupModal from '@/components/Modals/PopupModal.vue'
import { miscSvgList } from '@/helpers/globals'
import Markdown from 'vue3-markdown-it'

const props = defineProps<{
  proposal: IPropDetails
  title: string
  desc: string
}>()

const emit = defineEmits(['dismiss'])

function dismiss () {
  emit('dismiss')
}
</script>

<style lang="scss">
.prop-details-modal {
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.prop-details-modal div {
  height: 85vh;
  width: 85vw;
}
</style>
