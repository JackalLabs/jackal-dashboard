<template>
  <div
    class="storageusedbar"
    tabindex="0"
  >
    <span>Storage Used:</span>
    <div class="outerbar mt">
      <div class="innerbar"></div>
    </div>
    <router-link
        :to="'/billing'"
      >
        <button
    @click="click"
     class="primary-btn mt"
     >
     Buy Storage
     </button>
      </router-link>

  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import js from 'jackal.js'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
// import IPseudovuex from '@/interfaces/classes/IPseudovuex'
// import { getStore } from '@/pseudovuex'
// import Dropdown from '@/components/DropDown.vue'
// import FolderIcon from '@/assets/svg/FolderIcon.vue'

@Options({
  data: () => ({
    activeStore: getStore() as IPseudovuex
  }),
  methods: {
    click() {
      // js.
      const store = this.activeStore.globalWallet.jackalAccount.address
      console.log(store)
    }
  }
})
export default class StorageUsedBar extends Vue {}
</script>

<style scoped lang="scss">
.outerbar{
  background-color: white;
  width: 100%;
  height: 10px;
  border-radius: 10px;
  overflow: hidden;
}
.innerbar{
  background-color: aquamarine;
  width: 40%;
  height: 100%;
}

.primary-btn{
  padding: 10px 1rem;
  border-radius: 14px;
  // border: 1px solid #040D21; in app.vue
  background-color: #078286;
  color: #FFFFFF;
  font-weight: bold;
}

.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}

.mt {
  margin-top: 10px;
}
</style>
