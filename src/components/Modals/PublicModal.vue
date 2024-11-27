<template>
  <ViewFileDash v-if="props.meta" :modal="true" :meta="props.meta" :close="props.close" :parent="props.parent" :left="props.left" :right="props.right" />
</template>

<script lang="ts" setup>
    import { IBaseMetaData } from '@jackallabs/jackal.js'
    import ViewFileDash from '@/views/ViewFileDash.vue'

    const props = defineProps<{
      meta?: IBaseMetaData,
      close?: Function,
      parent?: string
      left: Function,
      right: Function
    }>()
</script>

<style lang="scss"></style>
