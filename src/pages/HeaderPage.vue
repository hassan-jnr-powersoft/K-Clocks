<template>
  <header>
    <!-- <i v-eva="{ name: 'github', animation: 'pulse', fill: 'limegreen' }"></i> -->
    <!-- <i v-eva="{ name:'moon-outline', fill: 'black' }"></i> -->
    <div class="relative">
      <div class="flex items-start justify-between">
        <div class="!w-[25%] relative">
          <img src="../assets/header/Logo header.jpg" alt="" class="w-24 pl-4 pr-0 py-5">

        </div>
        <div class="relative w-[75%]">
          <img src="../assets/header/Home img.png" alt="" class="w-[100%] h-full object-cover">
          <div class="absolute top-5 right-5">
            <div class="flex items-start space-x-4">
              <i data-eva="moon-outline" class="w-5"></i>
              <i data-eva="shopping-cart-outline" class="w-5"></i>
              <i data-eva="grid-outline" class="w-5"></i>
            </div>
          </div>

        </div>
      </div>
      <div class=" z-50 absolute bottom-[35%] -left-[2.7rem] -rotate-90">
        <div class="flex space-y-14 space-x-5 font-roboto">
          <h6 class="text-color-light text-[13px]">Twitter</h6>
          <h6 class="text-color-light text-[13px]">Instagram</h6>
          <h6 class="text-color-light text-[13px]">Facebook</h6>
        </div>
      </div>
    </div>

  </header>
</template>
