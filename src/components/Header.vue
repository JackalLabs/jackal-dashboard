<template>
  <div id="header">
    <div class="wrapper">
      <WalletData :wallet="wallet" />
      <Alpha v-if="adminMode" :func2="func2" :func3="func3" :func5="func5" :func6="func6" />
      <div class="alpha">
        <div>{{ version }}</div>
        <div>
          <span @click="adminMode = !adminMode" role="button" class="btn">Open Admin</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import WalletData from './WalletData.vue'
import Alpha from "@/components/Alpha";
import { Wallet } from "@/interfaces/IWallet";


export default defineComponent({
  name: "Header",
  components: {
    Alpha,
    WalletData,
  },
  props: {
		func2: Function,
		func3: Function,
		func5: Function,
		func6: Function,
		wallet: Wallet,
		version: String
	},
  data: () => ({
    adminMode: false
  })
})
</script>

<style scoped>
#header {
  height: 100%;
  width: 100%;
  background-color: black;
}

.btn {
  cursor: pointer;
  padding: 5px;
  border: 2px solid;
  border-radius: 5px;
}
.wrapper {
  margin: 8px;
  display: flex;
  justify-content: space-between;
}
</style>
