<script setup>
defineProps({
    sidebarCollapsed: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(["toggle-sidebar"]);
</script>

<template>
    <header class="app-topbar">
        <button
            class="icon-button sidebar-toggle"
            type="button"
            aria-label="Toggle navigation"
            :title="sidebarCollapsed ? 'Expand navigation' : 'Collapse navigation'"
            @click="emit('toggle-sidebar')"
        >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path v-if="!sidebarCollapsed" d="M9 4v16M14 9l-2 3 2 3" />
                <path v-else d="M15 4v16M10 9l2 3-2 3" />
            </svg>
        </button>

        <div class="topbar-spacer"></div>

        <div class="topbar-actions">
            <button class="icon-button" type="button" aria-label="Applications" title="Applications">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="5" height="5" rx="1" />
                    <rect x="15" y="4" width="5" height="5" rx="1" />
                    <rect x="4" y="15" width="5" height="5" rx="1" />
                    <rect x="15" y="15" width="5" height="5" rx="1" />
                </svg>
            </button>
            <button
                class="icon-button notification-button"
                type="button"
                aria-label="Notifications"
                title="Notifications"
            >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M18 9a6 6 0 0 0-12 0c0 7-2.5 7-2.5 9h17C20.5 16 18 16 18 9ZM10 21h4" />
                </svg>
                <span class="notification-dot" aria-hidden="true"></span>
            </button>
        </div>

        <div class="topbar-divider" aria-hidden="true"></div>

        <button class="account-menu" type="button" aria-label="Open account menu">
            <span class="account-avatar" aria-hidden="true">U</span>
            <span class="account-copy">
                <strong>My account</strong>
                <small>Profile &amp; settings</small>
            </span>
            <svg class="account-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
            </svg>
        </button>
    </header>
</template>
