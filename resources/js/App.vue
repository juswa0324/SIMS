
<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

// Layout components
import AppSidebar from './components/layouts/AppSidebar.vue';
import AppHeader from './components/layouts/AppHeader.vue';

// Keep desktop collapse state separate from the mobile drawer state.
const sidebarOpen = ref(true);
const mobileSidebarOpen = ref(false);
const mobileMediaQuery = typeof window !== 'undefined'
    ? window.matchMedia('(max-width: 760px)')
    : null;
const isMobile = ref(mobileMediaQuery?.matches ?? false);

const syncViewport = () => {
    isMobile.value = mobileMediaQuery?.matches ?? false;

    if (!isMobile.value) {
        mobileSidebarOpen.value = false;
    }
};

onMounted(() => {
    syncViewport();
    mobileMediaQuery?.addEventListener('change', syncViewport);
});

onUnmounted(() => {
    mobileMediaQuery?.removeEventListener('change', syncViewport);
});

// Toggle sidebar
const toggleSidebar = () => {
    if (isMobile.value) {
        mobileSidebarOpen.value = !mobileSidebarOpen.value;
        return;
    }

    sidebarOpen.value = !sidebarOpen.value;
};

const closeMobileSidebar = () => {
    mobileSidebarOpen.value = false;
};
</script>

<template>
    <div
        class="app-layout"
        :class="{
            'sidebar-collapsed': !sidebarOpen && !isMobile,
            'mobile-sidebar-open': isMobile && mobileSidebarOpen,
        }"
    >

        <!-- Sidebar -->
        <AppSidebar
            :sidebar-open="isMobile || sidebarOpen"
            @navigate="closeMobileSidebar"
        />

        <button
            v-if="isMobile && mobileSidebarOpen"
            type="button"
            class="sidebar-backdrop"
            aria-label="Close navigation menu"
            @click="closeMobileSidebar"
        ></button>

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
