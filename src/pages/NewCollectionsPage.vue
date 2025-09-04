<template>
    <main class="font-roboto">
        <div class="uppercase text-3xl font-bold w-10/12 ml-5 mr-auto mt-12">
            <div class="">
                New Watch
            </div>
            <div class="pt-2">Collections B720</div>
        </div>
        <div class="w-[90%] mx-auto my-4 text-color text-[16px]">
            Latest arrival of the new imported watches of the B720 series, with a modern and resistant design.
        </div>
        <div class="text-xl font-medium text-first w-[90%] mx-auto">$1245</div>
        <!-- Combined Buttons -->
        <div class="flex items-center justify-start mx-5 my-10 ">
            <button
                class="px-7 py-4 bg-light-grey text-[#595959] font-semibold text-sm hover:text-md uppercase ">Discover</button><button
                class="bg-[#2B2B2B] text-white px-8 py-4 uppercase font-semibold text-sm hover:text-md cart">Add
                to
                Cart
            </button>
        </div>
    </main>
</template>

<script>
import { defineComponent } from 'vue';

export default defineComponent({
    // components: {
    //     name: NewCollections,
    // }
})
</script>

<style>
.cart {
    transition: all 0.5s;
    /* transition-timing-function: cubic-bezier(0.3, 10, 0, 0); */
}

.cart:hover {
    transform: scale(1.2);
    box-shadow: -1px 6px 10px 0 rgba(120, 60, 20, .2);
}
</style>