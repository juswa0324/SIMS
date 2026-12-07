<script setup>
import { ref } from "vue";
import AppHeader from "../components/AppHeader.vue";
import AppSidebar from "../components/AppSidebar.vue";

defineProps({
    activePage: {
        type: String,
        default: "Dashboard",
    },
    navigation: {
        type: Array,
        default: () => [],
    },
});

const emit = defineEmits(["navigate"]);
const sidebarCollapsed = ref(false);
const mobileSidebarOpen = ref(false);
const currentYear = new Date().getFullYear();

function toggleSidebar() {
    if (window.matchMedia("(max-width: 760px)").matches) {
        mobileSidebarOpen.value = !mobileSidebarOpen.value;
        return;
    }

    sidebarCollapsed.value = !sidebarCollapsed.value;
}

function navigate(page) {
    emit("navigate", page);
    mobileSidebarOpen.value = false;
}
</script>

<template>
    <div
        class="app-layout"
        :class="{
            'sidebar-collapsed': sidebarCollapsed,
            'mobile-sidebar-open': mobileSidebarOpen,
        }"
    >
        <AppSidebar
            :navigation="navigation"
            :active-page="activePage"
            @navigate="navigate"
        />

        <button
            v-if="mobileSidebarOpen"
            class="sidebar-backdrop"
            type="button"
            aria-label="Close navigation"
            @click="mobileSidebarOpen = false"
        ></button>

        <div class="app-main">
            <AppHeader
                :sidebar-collapsed="sidebarCollapsed"
                @toggle-sidebar="toggleSidebar"
            />

            <main class="page-content">
                <slot />
            </main>

            <footer class="app-footer">
                <span><span class="footer-mark" aria-hidden="true"></span> SIMS</span>
                <span>© {{ currentYear }} Sales &amp; Inventory Management System</span>
            </footer>
        </div>
    </div>
</template>
