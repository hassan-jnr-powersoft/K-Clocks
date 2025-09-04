<template>
    <BarComponent />
    <div class="uppercase text-md font-semibold font-roboto text-center tracking-wider">Our Story</div>
    <div class=" text-2xl font-medium w-10/12 ml-5 mr-auto mt-16">
        <div class="">
           Inspirational Watch of
        </div>
        <div class="-mt-1">this year</div>
    </div>
    <div class="w-[90%] mx-auto my-4 text-color text-[15px] leading-tight">
        The latest and modern watches of this year, is available in various presentations in this store, discover them now.
    </div>
    <!-- <div class="text-2xl font-bold text-first w-[90%] mx-auto">$1245</div> -->
    <!-- Combined Buttons -->
    <div class="flex items-center justify-start mx-5 my-10 ">
        <!-- <button
                class="px-7 py-4 bg-light-grey text-[#595959] font-semibold text-sm hover:text-md uppercase ">Discover
            </button> -->

        <button class="bg-[#2B2B2B] text-white px-8 py-4 font-semibold text-sm hover:text-md cart">
            Discover
        </button>
    </div>

    <!-- Watch Component -->
     <TopWatchComponent />
</template>

<script>
import BarComponent from '@/components/BarComponent.vue';
import TopWatchComponent from '@/components/TopWatchComponent.vue';
export default {
    name: 'Our Story Page',
    components: {
        BarComponent,
        TopWatchComponent
    },
    data() {

        return {

        }
    },
    methods: {

    }
}
</script>

<style></style>