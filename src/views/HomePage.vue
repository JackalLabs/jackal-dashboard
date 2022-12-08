<template>
  <!-- <div class="main-view-right-top">
    <nav aria-label="Breadcrumb">
      <ul class="breadcrumbs">
        <li class="crumb">
          <a href="#">Link</a>
        </li>
        <li class="crumb">
          <a href="#">Link</a>
        </li>
        <li class="crumb">
          <a href="#">Link</a>
        </li>
      </ul>
      
    </nav>
    <button id="filter-toggle" type="button">Filter</button>
    <h1>Page Title</h1>
  </div>
  <div class="main-view-right-bottom">
    <div class="content-container">
      <div class="content-container-header">
        
      </div>

      <div class="content-container-cols"> -->
        <ul class="tiles">
        <HomePageTile
          v-for="(item, index) in navOptions"
          :key="index"
          :icon="item.icon"
          :label="item.label"
          :desc="item.desc"
          :path="item.path"
        />
        <HomePageTile
          :icon="'home'"
          :label="'Billing'"
          :desc="'sample'"
          :path="'/billing'"
        />
      </ul>
      <!-- </div>
    </div>
    <div class="main-view-right-bottom-right">
        <div class="box">
          <h2>Heading Level 2</h2>
          <p>Paragraph text</p>
          <ul>
            <li>List Item</li>
            <li>List Item</li>
            <li>List Item</li>
          </ul>

        </div>


    </div> -->
  
  <!-- </div> -->
</template>

<script setup lang="ts">
import HomePageTile from "@/components/HomePageTile.vue";
import { navOptions } from "@/helpers/listOptions";

import RightMenu from "@/components/RightMenu.vue";
import BreadCrumbs from "@/components/Storage/Breadcrumbs.vue";
</script>

<style scoped lang="scss"></style>
