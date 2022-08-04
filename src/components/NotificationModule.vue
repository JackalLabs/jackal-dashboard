<template>
  <div class="notification">
    <aside :class="error && 'error'">
      <p>{{ message }}</p>
      <footer>
        <div>{{error ? '✖ Failed' : '✔ Succeeded' }}</div>
        <div>Just now</div>
      </footer>
    </aside>

  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

@Options({
  props: {
    message: String,
    error: Boolean
  }
})

export default class NotificationModule extends Vue {
  msg!: string
}
</script>

<style scoped>

.error {
  background: #fd5757;
}

aside {
  animation: notify ease-in-out 2.5s;
  border-radius: 5px;
  bottom: 0;
  font-size: 12px;
  margin: 1em;
  padding: 2px 15px;
  position: fixed;
  transform: translateY(10em);
  right: 0;
  background: #82e09b;
  color: black;
  box-shadow: -2px 3px 12px #92929226;
}

@keyframes notify {
  0% { transform: translateX(10em) }
  5% { transform: translateX(0) }
  95% { transform: translateX(0) }
  100% { transform: translateX(10em) }
}

footer{
  display:flex;
  gap: 2rem;
  justify-content: space-between;
}

footer *:last-child{
  color:#434343;
}
</style>
