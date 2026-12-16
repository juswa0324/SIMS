
<script setup>
import { ref } from 'vue';

import {
    Menu,
    Bell,
    ChevronDown,
    User,
    Settings,
    LogOut
} from '@lucide/vue';

const emit = defineEmits(['toggle-sidebar']);

const accountMenuOpen = ref(false);
const notificationsCount = ref(3);

// Temporary user information
const user = ref({
    name: 'Joshua De Leon',
    role: 'Administrator',
    initials: 'JD'
});

const toggleAccountMenu = () => {
    accountMenuOpen.value = !accountMenuOpen.value;
};

const closeAccountMenu = () => {
    accountMenuOpen.value = false;
};

const logout = () => {
    // Implement Laravel logout API integration later
    console.log('Logging out...');
    closeAccountMenu();
};
</script>

<template>
    <header class="app-topbar">

        <!-- Sidebar Toggle -->
        <button
            type="button"
            class="icon-button sidebar-toggle"
            aria-label="Toggle sidebar"
            @click="emit('toggle-sidebar')"
        >
            <Menu />
        </button>

        <!-- Header Title -->
        <!-- <div class="header-title">
            <span class="header-title-main">SIMS</span>
            <span class="header-title-sub">Management Dashboard</span>
        </div> -->

        <div class="topbar-spacer"></div>

        <!-- Header Actions -->
        <div class="topbar-actions">

            <!-- Notifications -->
            <button
                type="button"
                class="icon-button notification-button"
                aria-label="Notifications"
            >
                <Bell />

                <span
                    v-if="notificationsCount > 0"
                    class="notification-dot"
                ></span>
            </button>

            <!-- Divider -->
            <div class="topbar-divider"></div>

            <!-- Account Menu -->
            <div class="account-dropdown">

                <button
                    type="button"
                    class="account-menu"
                    @click="toggleAccountMenu"
                >
                    <div class="account-avatar">
                        {{ user.initials }}
                    </div>

                    <div class="account-copy">
                        <strong>{{ user.name }}</strong>
                        <small>{{ user.role }}</small>
                    </div>

                    <ChevronDown class="account-chevron" />
                </button>

                <!-- Dropdown -->
                <div
                    v-if="accountMenuOpen"
                    class="account-dropdown-menu"
                >
                    <button
                        type="button"
                        @click="closeAccountMenu"
                    >
                        <User :size="17" />
                        My Profile
                    </button>

                    <button
                        type="button"
                        @click="closeAccountMenu"
                    >
                        <Settings :size="17" />
                        Account Settings
                    </button>

                    <div class="dropdown-divider"></div>

                    <button
                        type="button"
                        class="logout-button"
                        @click="logout"
                    >
                        <LogOut :size="17" />
                        Logout
                    </button>
                </div>

            </div>

        </div>

    </header>
</template>
