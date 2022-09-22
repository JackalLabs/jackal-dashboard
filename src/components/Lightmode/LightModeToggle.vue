<template>
</template>

<script lang="ts">
import { ref } from "vue";

const dark = ref(true);

const toggleDark = () => {
    dark.value = !dark.value;
}
</script>

<style scoped>
</style>