<template>
    <main class="font-roboto">
        <BarComponent />

        <div class="uppercase text-md  font-semibold font-roboto text-center tracking-widest">Featured</div>
        <div class="grid grid-cols-1 md:grid-cols-3 ">
            <CardComponent v-for="card in cards" :key="card.id" :id="card.id" :title="card.title" :price="card.price"
                :image="card.image" :sale="card.sale" :isExpanded="expandedCard === card.id" @toggle="toggleExpand">
                {{ card.details }}
            </CardComponent>
        </div>
    </main>
</template>

<script>
import BarComponent from '@/components/BarComponent.vue';
import CardComponent from '../components/CardComponent.vue';

export default {
    name: "FeaturedPage",
    components: {
        BarComponent,
        CardComponent
    },
    data() {
        return {
            cards: [
                {
                    id: 1,
                    title: "Jazzmaster",
                    price: 1050,
                    image: new URL('@/assets/featured/featured1 1.jpg', import.meta.url).href,
                    sale: true,
                    // details: "A classic watch with modern design.",
                },
                {
                    id: 2,
                    title: "Rolex Submariner",
                    price: 5200,
                    image: new URL('@/assets/featured/featured2.jpg', import.meta.url).href,
                    sale: false,
                    // details: "Luxury diver’s watch.",
                },
                {
                    id: 3,
                    title: "Omega Speedmaster",
                    price: 4100,
                    image: new URL('@/assets/featured/featured3.jpg', import.meta.url).href,
                    sale: true,
                    // details: "The Moonwatch – history on your wrist.",
                },
            ],
            expandedCard: null, // 👈 this is reactive automatically
        }
    },
    methods: {
        toggleExpand(id) {
            this.expandedCard = this.expandedCard === id ? null : id
        }
    }
}
</script>
