<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="registration-modal-header"
        class="registration-modal box"
        role="dialog"
      >
        <form>
          <h2 id="registration-modal-header">Notice</h2>
          <p>
            Only alphanumeric characters, and the - or _ charaters are permitted
            in RNS addresses. Any noncompliant characters will be automatically
            removed upon submission.
          </p>
          <div class="form-group">
            <label for="registration-name">What Name?</label>
            <input type="text" id="registration-name" v-model="rnsValues.name.value" />
          </div>
          <div class="form-group">
            <label for="registration-years">For How Many Years?</label>
            <input type="text" id="registration-years" v-model="rnsValues.years.value" />
          </div>
          <p>
            Cost of name per year: {{ price }} $JKL
          </p>
          <p>
            Total cost today: {{ Number(price) * (Number(rnsValues.years.value) || 0)}} $JKL
          </p>
          <div class="button-bar">
            <button
              class="primary-btn"
              type="button"
              @click="submitRegistration"
            >
              Register
            </button>
            <button class="primary-btn" type="button" @click="props.func(null)">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import type { IRnsRegistrationItem } from '@jackallabs/jackal.js'
  import { computed, ref } from 'vue'
  import type { Ref } from 'vue'
  import { condenseLargeNumbers } from '@/helpers/util'

  const props = defineProps<{ func: any }>()

  interface IRnsValuesData {
    name: Ref<string>
    years: Ref<string>
  }

  const rnsValues: IRnsValuesData = {
    name: ref(''),
    years: ref('')
  }

  const price = computed(() => {
    const base = 7500000 /* ujkl */
    let modifier
    switch (rnsValues.name.value.length) {
      case 0:
        return 0
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        modifier = 2 ** (6 - rnsValues.name.value.length)
        break
      default:
        modifier = 1
    }
    return condenseLargeNumbers(base * modifier)
  })

  function submitRegistration() {
    const final: IRnsRegistrationItem = {
      nameToRegister: sanitizeRnsPurchase(rnsValues.name.value),
      yearsToRegister: Number(rnsValues.years.value) || 1,
      data: '{}'
    }
    props.func(final)
  }

  function sanitizeRnsPurchase(rns: string) {
    const cleanRns = rns.replace(/ /g, '_').replace(/[^\w-]/g, '')
    return cleanRns
  }
</script>

<style lang="scss">
  .registration-modal br {
    display: none;
  }

  .registration-modal p {font-size:1rem;line-height:1.5;}

</style>
