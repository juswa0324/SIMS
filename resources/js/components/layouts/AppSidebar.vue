
<script setup>
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Boxes,
    Users,
    Truck,
    ClipboardList,
    ChartNoAxesCombined,
    Settings
} from '@lucide/vue';

import { useRoute } from 'vue-router';



const emit = defineEmits(['navigate']);

defineProps({
    sidebarOpen: {
        type: Boolean,
        default: true
    }
});

const route = useRoute();

const menuItems = [
    {
        title: 'Dashboard',
        icon: LayoutDashboard,
        route: '/dashboard',
    },
    {
        title: 'Products',
        icon: Package,
        route: '/products',
    },
    {
        title: 'Sales',
        icon: ShoppingCart,
        route: '/sales',
    },
    {
        title: 'Inventory',
        icon: Boxes,
        route: '/inventory',
    },
    {
        title: 'Customers',
        icon: Users,
        route: '/customers',
    },
    {
        title: 'Suppliers',
        icon: Truck,
        route: '/suppliers',
    },
    {
        title: 'Purchases',
        icon: ClipboardList,
        route: '/purchases',
    },
    {
        title: 'Reports',
        icon: ChartNoAxesCombined,
        route: '/reports',
    },
    {
        title: 'Settings',
        icon: Settings,
        route: '/settings',
    },
];
</script>

<template>
    <aside class="app-sidebar">

        <!-- Sidebar Brand -->
        <div class="sidebar-brand">
            <RouterLink to="/dashboard" class="brand-link">
                <div class="brand-mark">
                    <LayoutDashboard :size="20" />
                </div>

                <div class="brand-copy" v-if="sidebarOpen">
                    <strong>SIMS</strong>
                    <small>Management System</small>
                </div>
            </RouterLink>
        </div>

        <!-- Sidebar Navigation -->
        <div class="sidebar-nav-scroll">

            <p class="sidebar-section-label" v-if="sidebarOpen">
                MAIN MENU
            </p>

            <nav class="sidebar-nav">

                <RouterLink
                    v-for="item in menuItems"
                    :key="item.route"
                    :to="item.route"
                    class="nav-link"
                    active-class="is-active"
                    @click="emit('navigate')"
                >
                    <span class="nav-icon">
                        <component :is="item.icon" />
                    </span>

                    <span
                        v-if="sidebarOpen"
                        class="nav-label"
                    >
                        {{ item.title }}
                    </span>

                    <span
                        v-if="route.path === item.route"
                        class="nav-active-mark"
                    ></span>

                </RouterLink>

            </nav>
        </div>

        <!-- Sidebar Footer -->
        <div class="sidebar-bottom">
            <span class="status-indicator"></span>

            <span v-if="sidebarOpen">
                System Online
            </span>
        </div>

    </aside>
</template>
