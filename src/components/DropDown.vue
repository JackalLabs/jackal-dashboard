<template>
    <transition name="fade" appear>
        <div class="sub-menu">
            <div v-for="(item, i) in items" :key="i" class="menu-item">
                <div>{{item.name}}</div>
            </div>
        </div>
    </transition>
</template>

<script>
import { Vue } from 'vue-class-component'

export default {
  name: 'dropdown',
  props: ['items'],
  data () {
    return {
    //   isOpen: true
    }
  }
}

</script>

<style scoped lang="scss">

.sub-menu {
  display: flex;
  position: absolute;
  flex-direction: column;
  width: 200px;
  align-items: center;
  background-color: #0B152C;
  box-shadow: 0px 4px 30px #000000;
  border-radius: 12px;
}

</style>
