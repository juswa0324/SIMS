<script setup>
import { computed, ref } from "vue";
import AppButton from "../components/AppButton.vue";
import AppInput from "../components/AppInput.vue";
import AppLayout from "../layouts/AppLayout.vue";

const currentPage = ref("Dashboard");
const productSearch = ref("");

const navigationItems = [
    { label: "Dashboard", icon: "dashboard" },
    { label: "Products", icon: "products" },
    { label: "Sales", icon: "sales" },
    { label: "Reports", icon: "reports" },
];

const descriptions = {
    Dashboard: "Sales and inventory overview",
    Products: "Browse and manage your inventory",
    Sales: "Review recent sales activity",
    Reports: "Track performance across your store",
};

const pageDescription = computed(() => descriptions[currentPage.value]);

const dashboardCards = [
    { label: "Today's sales", value: "₱12,450", note: "Across all transactions" },
    { label: "Orders today", value: "28", note: "Sales recorded today" },
    { label: "Low stock items", value: "5", note: "Items to review" },
    { label: "Products", value: "146", note: "In your inventory" },
];
</script>

<template>
    <AppLayout
        :active-page="currentPage"
        :navigation="navigationItems"
        @navigate="currentPage = $event"
    >
        <div class="page-heading">
            <div>
                <p class="breadcrumb">SIMS <span>/</span> {{ currentPage }}</p>
                <h1>{{ currentPage }}</h1>
                <p class="page-description">{{ pageDescription }}</p>
            </div>
            <AppButton v-if="currentPage === 'Products'">Add product</AppButton>
        </div>

        <section v-if="currentPage === 'Dashboard'" class="content-panel">
            <div class="panel-heading">
                <div>
                    <h2>Sales and inventory overview</h2>
                    <p>A quick summary of your store</p>
                </div>
                <span class="period-label">Today</span>
            </div>

            <div class="stats-grid">
                <article
                    v-for="(item, index) in dashboardCards"
                    :key="item.label"
                    class="stat-card"
                >
                    <div class="stat-card-top">
                        <p>{{ item.label }}</p>
                        <span class="stat-icon" :class="'stat-icon-' + index" aria-hidden="true">
                            <svg v-if="index === 0" viewBox="0 0 24 24" fill="none">
                                <path d="M4 19.5h16M6 15l4-4 3 3 5-7M15 7h3v3" />
                            </svg>
                            <svg v-else-if="index === 1" viewBox="0 0 24 24" fill="none">
                                <path d="M5 7h14l1 13H4L5 7Z" />
                                <path d="M9 9V6a3 3 0 0 1 6 0v3" />
                            </svg>
                            <svg v-else-if="index === 2" viewBox="0 0 24 24" fill="none">
                                <path d="M12 3 21 19H3L12 3Z" />
                                <path d="M12 9v4M12 16.5v.1" />
                            </svg>
                            <svg v-else viewBox="0 0 24 24" fill="none">
                                <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
                                <path d="m4.5 7.7 7.5 4.4 7.5-4.4M12 12v9" />
                            </svg>
                        </span>
                    </div>
                    <strong class="stat-value">{{ item.value }}</strong>
                    <span class="stat-note">{{ item.note }}</span>
                </article>
            </div>
        </section>

        <section v-else-if="currentPage === 'Products'" class="content-panel">
            <div class="panel-heading">
                <div>
                    <h2>Product finder</h2>
                    <p>Search your inventory by product name</p>
                </div>
            </div>
            <div class="product-search">
                <AppInput
                    v-model="productSearch"
                    label="Search products"
                    placeholder="Enter a product name"
                />
                <p v-if="productSearch" class="search-feedback">
                    Searching for: <strong>{{ productSearch }}</strong>
                </p>
            </div>
        </section>

        <section v-else-if="currentPage === 'Sales'" class="content-panel">
            <div class="panel-heading">
                <div>
                    <h2>Sales activity</h2>
                    <p>Your sales transactions will appear here.</p>
                </div>
            </div>
            <AppButton variant="secondary">View sales</AppButton>
        </section>

        <section v-else class="content-panel">
            <div class="panel-heading">
                <div>
                    <h2>Reports</h2>
                    <p>Sales and inventory reports will appear here.</p>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
