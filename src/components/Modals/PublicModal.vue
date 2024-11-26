<template>
  <ViewFileDash v-if="props.meta" :modal="true" :meta="props.meta" :close="props.close"/>
</template>

<script lang="ts" setup>
    import { IBaseMetaData } from '@jackallabs/jackal.js'
    import ViewFileDash from '@/views/ViewFileDash.vue'

    const props = defineProps<{ meta?: IBaseMetaData, close?: Function }>()
</script>

<style lang="scss"></style>
