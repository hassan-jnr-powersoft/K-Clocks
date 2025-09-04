<script>
import { defineComponent } from "vue";
import HeaderPage from "./pages/HeaderPage.vue";
import NewCollectionsPage from "./pages/NewCollectionsPage.vue";
import FeaturedPage from "./pages/FeaturedPage.vue";
import StoryPage from "./pages/StoryPage.vue";
export default defineComponent({
  components: {
    HeaderPage,
    NewCollectionsPage,
    FeaturedPage,
    StoryPage,
  },
})
</script>


<template>
  <div class="font-roboto">
    <HeaderPage />
    <NewCollectionsPage />
    <FeaturedPage />
    <StoryPage />
  </div>
  <!-- <router-view /> -->
</template>

<style>
body {
  background-color: #FCFCFC;
}
</style>
