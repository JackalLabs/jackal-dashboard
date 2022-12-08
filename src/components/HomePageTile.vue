<template>
  <li>
    <router-link
      class="home-page-tile"
      :to="path"
    >
    <span class="icon">
      <component :is="navSvgList[icon]" />
    </span>
    <span class="label">
      {{ label }}
    </span>
    <span class="desc">
      {{ desc }}
    </span>
    </router-link> 
  </li>
</template>

<script setup lang="ts">
import { navSvgList } from '@/helpers/globals'

defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  desc: { type: String, required: true },
  path: { type: String, required: true }
})
</script>

<style lang="scss" scoped>
// .content-container-cols-col {
  
// }
.app-container .app-main .app-main-left ul.tiles li {width:24%;}
 a {
 overflow:hidden;
 border-radius: 1.25rem;
 background:rgba(165,178,200,.1);
}


[curr-mode="light"] a {
  background:rgba(165,178,200,.8);
  color:var(--clr-black-fogra);
}

// .content-container-cols-col 
.icon {
  display:block;
  width:100%;
  background:rgba(165,178,200,.1);
  text-align: center !important;
  padding:2.65rem;
  margin-bottom:.5rem;
}

[curr-mode="light"] .icon {
  background:rgba(165,178,200,.8);
}

.icon svg,
.icon svg path {
  width:48px;
  height:48px;
  display:inline-block;
  fill:#fefefe !important;
  color:#fefefe !important;

}

[curr-mode="light"] .icon svg,
[curr-mode="light"] .icon svg path {
    fill:#fefefe !important;
}

 .label {
  line-height: 19px;
  padding:0 1rem;
}

.desc {
  font-size: 14px;
  line-height: 19px;
  color:rgb(165,178,200);
  padding:0 1rem .5rem;
}

[curr-mode="light"] .desc {
  color:inherit;
}



</style>
