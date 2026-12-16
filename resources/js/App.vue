
<script setup>
import { ref } from 'vue';

// Layout components
import AppSidebar from './components/layouts/AppSidebar.vue';
import AppHeader from './components/layouts/AppHeader.vue';

// Sidebar state
const sidebarOpen = ref(true);

// Toggle sidebar
const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value;
};

// Open sidebar
const openSidebar = () => {
    sidebarOpen.value = true;
};

// Close sidebar
const closeSidebar = () => {
    sidebarOpen.value = false;
};
</script>

<template>
    <div
        class="app-layout"
        :class="{ 'sidebar-collapsed': !sidebarOpen }"
    >

        <!-- Sidebar -->
        <AppSidebar
            :sidebar-open="sidebarOpen"
        />

        <!-- Main Content -->
        <main class="app-main">

            <!-- Header -->
            <AppHeader
                @toggle-sidebar="toggleSidebar"
            />

            <!-- Page Content -->
            <div class="page-content">
                <RouterView />
            </div>

        </main>

    </div>
</template>
