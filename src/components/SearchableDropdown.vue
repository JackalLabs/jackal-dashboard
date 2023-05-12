<template>
  <!--  TODO - update the markup and verify everything still works -->
  <div v-if="options" class="dropdown">
    <div class="dropdown-toggle">
      <input
        v-model="data.searchFilter.value"
        :name="props.name"
        :placeholder="props.placeholder"
        @blur="exit()"
        @focus="showOptions()"
        @keyup="keyMonitor"
      />
    </div>
    <transition name="fade">
      <ul v-show="data.optionsShown.value" class="dropdown-menu">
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

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { computed, ref } from 'vue'

  const props = defineProps<{
    name: string
    options: string[]
    placeholder: string
  }>()

  interface IDataStore {
    optionsShown: Ref<boolean>
    searchFilter: Ref<string>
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
      const regex = new RegExp(data.searchFilter.value, 'ig')
      return props.options.filter((option: string) => option.match(regex))
    } else {
      return props.options
    }
  })

  function selectOption(option: string) {
    data.selected.value = option
    data.optionsShown.value = false
    emit('selected', option)
  }

  function showOptions() {
    data.searchFilter.value = ''
    data.optionsShown.value = true
  }

  function exit() {
    data.optionsShown.value = false
  }

  function keyMonitor(ev: KeyboardEvent) {
    if (ev.key === 'Enter' && filteredOptions.value.length === 1) {
      selectOption(filteredOptions.value[0])
    }
  }
</script>

<style scoped></style>
