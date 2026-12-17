<script setup>
import { ref } from "vue";

import AppCard from "@/components/AppCard.vue";

const products = ref([]);

</script>

<template>
    <AppCard
        title="Products"
        body-class="p-0"
    >
        <div class="overflow-x-auto">
            <table class="table table-zebra w-full">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                    </tr>
                </thead>

                <tbody>
                    <tr
                        v-for="product in products"
                        :key="product.id"
                    >
                        <td>{{ product.name }}</td>
                        <td>{{ product.price }}</td>
                        <td>{{ product.stock }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </AppCard>
</template>