<template>
  <PopupModal>
    <template v-slot:contents>
      
      <div
        aria-labelledby="prop-details-modal-header"
        class="prop-details-modal box"
        role="dialog"
      >
        <h2 id="prop-details-modal-header">
          Proposal #{{ props.proposal.proposalId }}
        </h2>
        <!-- TODO - <li>Proposer: {{ props.proposal.proposer? }}</li> -->
        <!-- TODO  can the popup be trigged by the ellilpse button rather than clicking the tile? This would be much better for ux.  we wouldn't need the discloser popup - go straight to the info -->
        <!-- Roy Erin Does this v-if work correctly?  I added it to clean up the output for a11y -->
        <h3 v-if="props.title.value">{{ props.title }}</h3>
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
          <div class="button-bar right">
          <button type="button" class="primary-btn" @click="dismiss">
            Close
          </button>
        </div>
       
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import type { IPropDetails } from 'jackal.js'
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import { miscSvgList } from '@/helpers/globals'

  // @ts-ignore
  import FromPropsMdInjector from '@/assets/md/fromPropsMdInjector.md'

  const props = defineProps<{
    proposal: IPropDetails
    title: string
    desc: string
  }>()

  const emit = defineEmits(['dismiss'])

  function dismiss() {
    emit('dismiss')
  }
</script>

<style lang="scss">
.prop-details-modal {text-align:left; font-size:1rem;}
.prop-details-modal p {text-align:left; font-size:1rem;}
.prop-details-modal .primary-btn {color:var(--clr-app-bg)}
</style>
