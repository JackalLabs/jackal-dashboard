<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="prop-details-modal-header"
        class="prop-details-modal box"
        role="dialog"
      >
        <div>
          <h2 id="prop-details-modal-header">
            #{{ props.proposal.proposalId }}
          </h2>
          <button type="button" @click="dismiss">
            <component :is="miscSvgList.cancel" />
          </button>
          <!--      TODO - <li>Proposer: {{ props.proposal.proposer? }}</li>-->
          <h3>{{ props.title }}</h3>
          <ul class="proposalDetails">
            <li>Status: {{ props.proposal.status }}</li>
            <li v-if="props.proposal.status === 2">
              Voting Ends: {{ props.proposal.votingEndTime }}
            </li>
            <li v-else>Voting Ended: {{ props.proposal.votingEndTime }}</li>
          </ul>
          <p>
            <FromPropsMdInjector :md="props.desc" />
          </p>
        </div>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import type { IPropDetails } from 'jackal.js/dist/interfaces'
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import { miscSvgList } from '@/helpers/globals'
  import FromPropsMdInjector from '@/assets/md/fromPropsMdInjector.md'

  const props = defineProps<{
    proposal: IPropDetails
    title: string
    desc: string
  }>()

  const emit = defineEmits(['dismiss'])

  function dismiss() {
    console.log('dismiss')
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
