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
          <li>Expiration: {{ props.meta.expireDate }}</li>
          <li>Current Owner: {{ props.meta.value }}</li>
          <li>
            <form>
              <div class="form-group">
                <label for="contents-website">Primary Website</label>
                <input type="text" id="contents-website" v-model="data.contents.value.website" />
              </div>
              <div class="form-group">
                <label for="contents-twitter">Twitter Handle</label>
                <input type="text" id="contents-twitter" v-model="data.contents.value.twitter" />
              </div>
              <div class="form-group">
                <label for="contents-keybase">Keybase ID</label>
                <input type="text" id="contents-keybase" v-model="data.contents.value.keybase" />
              </div>
              <div class="form-group">
                <label for="contents-notes">Public Notes</label>
                <textarea id="contents-notes" v-model="data.contents.value.notes" />
              </div>
            </form>
          </li>
          <li v-if="props.meta.subdomains.length > 0">
            <h4>Subdomains</h4>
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
          <button
            class="primary-btn"
            type="button"
            @click="props.func(data.contents.value)"
          >
            Save
          </button>
          <button class="primary-btn" type="button" @click="props.func(null)">
            Cancel
          </button>
        </div>

      </div>
    </template>

  </PopupModal>
</template>

<script lang="ts" setup>
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import type IRnsContents from '@/interfaces/IRnsContents'
  import type { IRnsExpandedItem } from '@jackallabs/jackal.js'
  import type { Ref } from 'vue'
  import { ref } from 'vue'

  const props = defineProps<{
    meta: IRnsExpandedItem
    func: any
  }>()

  interface IDataStore {
    name: string,
    contents: Ref<IRnsContents>
  }

  const data: IDataStore = {
    name: '',
    contents: ref(parseDataField())
  }

  function parseDataField(): IRnsContents {
    const baseline = {
      website: '',
      twitter: '',
      keybase: '',
      notes: ''
    }
    try {
      return { ...baseline, ...JSON.parse(props.meta.data) }
    } catch (err) {
      alert(err)
      return baseline
    }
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
