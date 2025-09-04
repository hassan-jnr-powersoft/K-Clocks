<template>
  <div
    class="mx-5 border border-gray-200 pt-10 pb-10 my-5 space-y-3 relative 
           rounded-none cursor-pointer 
           transition-all duration-300 ease-in-out 
           h-[21rem] overflow-hidden group"
    :class="[
      isExpanded ? 'h-[26.5rem] shadow-2xl shadow-gray-300/100' : 'h-[21rem]',
      'md:hover:h-[26.5rem] md:hover:shadow-lg md:hover:shadow-gray-300/100',
    ]"
    @click="toggle"
  >
    <!-- Product Image -->
    <img :src="image" alt="Product Image" class="mx-auto w-[43%]" />

    <!-- Product Name -->
    <div class="uppercase text-[19px] tracking-wider font-semibold text-center">
      {{ title }}
    </div>

    <!-- Price -->
    <div class="text-xl font-semibold text-first text-center -ml-2">
      ${{ price }}
    </div>

    <!-- Sale Badge -->
    <div
      v-if="sale"
      class="bg-first text-white px-4 pt-4 tracking-wider pb-2 top-9
             -left-5 absolute -rotate-90 font-medium uppercase w-16 text-xs"
    >
      Sale
    </div>

    <!-- Extra Content (button, slot) -->
    <div
      class="p-4 transition-all duration-300 ease-in-out"
      :class="[
        isExpanded ? 'max-h-[26rem]' : 'max-h-0',       
        'md:max-h-[26rem] md:group-hover:max-h-[26rem]',
      ]"
    >
      <div class="flex justify-center items-start">
        <button
          class="bg-[#2B2B2B] text-gray-200 px-8 py-4 uppercase font-semibold text-[14px] rounded-none"
        >
          Add to Cart
        </button>
      </div>
      <div class="mt-3 text-sm text-gray-600 text-center">
        <slot />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    id: { type: Number, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    sale: { type: Boolean, default: false },
    isExpanded: Boolean,
  },
  methods: {
    toggle() {
      // Only toggle on small screens
      if (window.innerWidth < 768) {
        this.$emit("toggle", this.id);
      }
    },
  },
};
</script>
