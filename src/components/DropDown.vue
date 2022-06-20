<template>
<div class="dropdown-content">
    <transition name="fade" appear>
        <div class="sub-menu">
            <div v-for="(item, i) in items" :key="i" class="menu-item">
                <div>{{item.name}}</div>
            </div>
        </div>
    </transition>
</div>
</template>

<script>

export default {
  name: 'dropdown',
  props: ['items']
}

</script>

<style scoped lang="scss">
.dropdown-content{
  position: absolute;
  top: 60px;
  left: -90px;
  z-index: 1;
}

.sub-menu {
  display: flex;
  flex-direction: column;
  width: 200px;
  padding: 1rem 0;
  align-items: center;
  background-color: #0B152C;
  box-shadow: 0px 4px 30px #000000;
  border-radius: 12px;
}

</style>
