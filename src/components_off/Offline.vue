<template>
<div id="loading">
  <div class="cont">
    <h1>
      Beta : : Coming Soon
    </h1>
  </div>
</div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Offline',
  data: () => ({
    count: 4
  })
})
</script>

<style scoped lang="scss">
$--s-1: #d9d9d9;
$--s-2: #9e9e9e;
$--s-3: #666666;
$--s-4: #2b2b2b;

#loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  margin: 0;
  font-family: 'Poppins';
  font-weight: 300;
  font-size: 24px;
  color: #F3EDD7;
  background: $--s-4;
}

.cont {
  max-width: 80vw;
}

a:link {
  color: #F3EDD7;
}
a:hover {
  color: lightgray;
}
a:visited {
  color: #F3EDD7;
}
</style>
