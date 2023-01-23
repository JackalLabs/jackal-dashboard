<template>
  <div class="avatar">
    <img v-if="avatarUrl" v-bind:src="avatarUrl" />
    <DefaultValidatorIcon v-else />
  </div>
</template>

<script lang="ts">
export default {
  props: {
    identity: String
  },
  async setup(props: any) {
    function fetchKeybaseImage (identity: string) {
      return fetch(
        `https://keybase.io/_/api/1.0/user/lookup.json?key_suffix=${identity}&fields=pictures`
      )
        .then(res => res.json())
        .then(res => res.them[0]?.pictures.primary.url || '')
        .catch(err => {
          console.warn(err)
          return ''
        })
    }
    const avatarUrl = await fetchKeybaseImage(props.identity)

    // expose to template and other options API hooks
    return {
      avatarUrl
    }
  }
}
</script>

<style scoped>
.avatar {
  height: 128px;
  width: 128px;
}
</style>
