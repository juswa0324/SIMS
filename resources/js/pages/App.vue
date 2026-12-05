<script setup>
import { ref } from "vue";
import AppButton from "../components/AppButton.vue";
import AppInput from "../components/AppInput.vue";

const currentPage = ref("Dashboard");
const productSearch = ref("");
const pages = ["Dashboard", "Products", "Sales", "Reports"];

const dashboardCards = [
    { label: "Today's sales", value: "₱12,450" },
    { label: "Orders today", value: "28" },
    { label: "Low stock items", value: "5" },
    { label: "Products", value: "146" },
];
</script>

<template>
    <div class="flex min-h-screen bg-slate-100 text-slate-800">
        <aside class="w-60 bg-slate-900 p-6 text-white">
            <h2 class="mb-8 text-xl font-bold">SIMS</h2>
            <nav class="space-y-2">
                <button
                    v-for="page in pages"
                    :key="page"
                    @click="currentPage = page"
                    class="block w-full rounded-lg px-4 py-3 text-left hover:bg-slate-700"
                    :class="{ 'bg-slate-700': currentPage === page }"
                >
                    {{ page }}
                </button>
            </nav>
        </aside>

        <main class="flex-1 p-8">
            <header class="mb-8 flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold">{{ currentPage }}</h1>
                    <p class="mt-1 text-slate-500">
                        Sales and inventory overview
                    </p>
                </div>
                <AppButton v-if="currentPage === 'Products'"
                    >Add product</AppButton
                >
            </header>

            <section
                v-if="currentPage === 'Dashboard'"
                class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
                <article
                    v-for="item in dashboardCards"
                    :key="item.label"
                    class="rounded-xl bg-white p-5 shadow-sm"
                >
                    <p class="text-sm text-slate-500">{{ item.label }}</p>
                    <p class="mt-2 text-2xl font-bold">{{ item.value }}</p>
                </article>
            </section>

            <section
                v-else-if="currentPage === 'Products'"
                class="max-w-sm rounded-xl bg-white p-6 shadow-sm"
            >
                <AppInput
                    v-model="productSearch"
                    label="Search products"
                    placeholder="Enter a product name"
                />
                <p v-if="productSearch" class="mt-3 text-sm text-slate-500">
                    Searching for: {{ productSearch }}
                </p>
            </section>

            <section
                v-else-if="currentPage === 'Sales'"
                class="rounded-xl bg-white p-6 shadow-sm"
            >
                <p class="text-slate-600">
                    Sales transactions will appear here.
                </p>
                <AppButton variant="secondary" class="mt-4"
                    >View sales</AppButton
                >
            </section>

            <section
                v-else-if="currentPage === 'Reports'"
                class="rounded-xl bg-white p-6 shadow-sm"
            >
                <p class="text-slate-600">
                    Sales and inventory reports will appear here.
                </p>
            </section>
        </main>
    </div>
</template>
