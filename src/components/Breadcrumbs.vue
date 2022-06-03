<template>
  <div class="breadcrumbs">
    <span>
      {{ location.split('/').join(' > ') }}
    </span>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'

@Options({
  props: {
    location: String
  }
})
export default class Breadcrumbs extends Vue {}
</script>

<style scoped lang="scss">
.breadcrumbs {
  width: calc(100% - 90px);
  display: flex;
  align-items: center;
  background: #0B152C;
  border-radius: 14px;
}

</style>
