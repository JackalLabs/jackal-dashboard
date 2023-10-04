<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="rns-details-modal-header"
        class="rns-details-modal box"
        role="dialog"
      >
        <h2 id="rns-details-modal-header">{{ props.meta.name }}</h2>
        <ul class="rnsDetails">
          <li>Expiration: {{ parseExpires(6000, props.meta.expires) }}</li>
          <li>Current Owner: {{ props.meta.value }}</li>
          <li>
            <span>Data:</span>
            <ul>
              <li>
                Primary Website: {{ data.contents.website }}
              </li>
              <li>
                Twitter Handle: {{ data.contents.twitter }}
              </li>
              <li>
                Keybase ID: {{ data.contents.keybase }}
              </li>
              <li>
                Public Notes: {{ data.contents.notes }}
              </li>
            </ul>
          </li>
          <li v-if="props.meta.subdomains.length > 0">
            <h3>Subdomains</h3>
            <ul>
              <li
                v-for="(sub, index) in props.meta.subdomains"
                :key="index"
              >
                {{ sub.name }}
              </li>
            </ul>
          </li>
        </ul>
        <div class="button-bar">
          <button class="primary-btn" type="button" @click="dismiss">
            Close
          </button>
        </div>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import type { IRnsItem } from '@jackallabs/jackal.js'
  import type IRnsContents from '@/interfaces/IRnsContents'

  const props = defineProps<{
    meta: IRnsItem
  }>()

  interface IDataStore {
    contents: IRnsContents
  }

  const data: IDataStore = {
    contents: parseDataField()
  }

  const emit = defineEmits(['dismiss'])

  function parseDataField(): IRnsContents {
    const baseline = {
      website: 'None',
      twitter: 'None',
      keybase: 'None',
      notes: 'None'
    }
    try {
      return { ...baseline, ...JSON.parse(props.meta.data) }
    } catch (err) {
      alert(err)
      return baseline
    }
  }

  function dismiss() {
    emit('dismiss')
  }

  /* stolen from rnsHandler */
  function parseExpires (blockTime: number, expires: number): string {
    const blockDiff = expires - 2000000
    const diffMs = blockDiff * blockTime
    const now = Date.now()
    const dd = new Date(now + diffMs)
    return dd.toLocaleString('default', {
      year: 'numeric',
      month: 'long',
      day: '2-digit'
    })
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
  .box ul {
    list-style-type:none;
  }
</style>
