<template>
<!--  TODO - update the markup and verify everything still works -->
  <div class="dropdown" v-if="options">
    <div class="dropdown-toggle">
      <input
        :name="props.name"
        @focus="showOptions()"
        @blur="exit()"
        @keyup="keyMonitor"
        v-model="data.searchFilter.value"
        :placeholder="props.placeholder"
      />
    </div>
    <transition name="fade">
      <ul class="dropdown-menu" v-show="data.optionsShown.value">
        <li
          v-for="(option, index) in filteredOptions"
          :key="index"
          @mousedown="selectOption(option)"
        >
          <span>{{ option }}</span>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Ref } from 'vue'

const props = defineProps<{
  name: string,
  options: string[],
  placeholder: string
}>()

interface IDataStore {
  optionsShown: Ref<boolean>,
  searchFilter: Ref<string>,
  selected: Ref<string>
}

const data: IDataStore = {
  optionsShown: ref(false),
  searchFilter: ref(''),
  selected: ref('')
}

const emit = defineEmits(['selected'])

const filteredOptions = computed(() => {
  if (data.searchFilter.value.length > 0) {
    const regex = new RegExp(data.searchFilter.value, 'ig');
    return props.options.filter((option: string) => option.match(regex))
  } else {
    return props.options
  }
})

function selectOption (option: string) {
  data.selected.value = option
  data.optionsShown.value = false
  emit('selected', option)
}
function showOptions () {
  data.searchFilter.value = ''
  data.optionsShown.value = true
}
function exit () {
  data.optionsShown.value = false
}
function keyMonitor (ev: KeyboardEvent) {
  if (ev.key === 'Enter' && filteredOptions.value.length === 1) {
    selectOption(filteredOptions.value[0])
  }
}
</script>

<style scoped>

</style>
