<template>
<!--  <li class="box">-->
<!--    <a href="#">-->
<!--      <span class="icon" aria-hidden="true">-->
<!--        <component :is="fileSvgList['folder']" />-->
<!--      </span>-->
<!--      <span class="label">-->
<!--      {{ props.name }}-->
<!--      </span>-->
<!--    </a>-->
<!--  </li>-->
  <li class="box">
    <button type="button">
        <span class="icon" aria-hidden="true">
          <component :is="miscSvgList['folder']" />
        </span>
      <span class="text">
          {{ props.name }}
        </span>
    </button>
  </li>
</template>

<script setup lang="ts">
import { miscSvgList } from '@/helpers/globals'

const props = defineProps<{ name: string }>()
</script>

<style lang="scss">
// .folder {
//   width: 140px;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
// }
// .folder-icon {
//   border-radius: 10px;
//   padding: 20px;
//   padding-right: 38px;
//   background: rgba(33, 187, 186, 0.2);
// }
// .folder-svg {
//   display: flex;
//   align-items: center;
//   border-radius: 10px;
//   height: 100px;
//   cursor: pointer;
// }

// .folder > .folder-svg > svg {
//   margin-top: auto;
//   margin-bottom: auto;
//   height: 60%;
//   width: 100%;
//   aspect-ratio: 1/1;
// }

// .ftext {
//   cursor: pointer;
// }

// .folder:hover .folder-icon {
//   opacity: 0.8;
// }

// .folder-name {
//   text-align: center;
//   margin-top: 7px;
// }

// .folder-file-count {
//   color: #757b87;
// }

// // Dropdown
// .dropdown-container {
//   position: relative;
//   display: flex;
//   align-items: center;
//   left: 25px;
//   top: -90px;
// }
// .dropdown-container:hover {
//   cursor: pointer;
// }

// .fade-enter-active {
//   transition: all 0.3s ease-out;
// }
// .fade-leave-active {
//   transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
// }
// .fade-enter-from,
// .fade-leave-to {
//   transform: translateY(-20px);
//   opacity: 0;
// }

// .placeholder .folder-icon {
//   opacity: 0.2;
//   border: 0.5px dashed;
//   transition: all 0.1s ease-out;
// }
// .placeholder:hover .folder-icon {
//   opacity: 0.8;
// }
</style>
