<script setup>
defineProps({
    navigation: {
        type: Array,
        default: () => [],
    },
    activePage: {
        type: String,
        default: "",
    },
});

const emit = defineEmits(["navigate"]);
</script>

<template>
    <aside class="app-sidebar" aria-label="Main navigation">
        <div class="sidebar-brand">
            <a
                class="brand-link"
                href="/"
                aria-label="SIMS home"
                @click.prevent="emit('navigate', 'Dashboard')"
            >
                <span class="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
                        <path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12.1V21" />
                    </svg>
                </span>
                <span class="brand-copy">
                    <strong>SIMS</strong>
                    <small>Sales &amp; Inventory</small>
                </span>
            </a>
        </div>

        <div class="sidebar-nav-scroll">
            <p class="sidebar-section-label">Workspace</p>
            <nav class="sidebar-nav">
                <button
                    v-for="item in navigation"
                    :key="item.label"
                    type="button"
                    class="nav-link"
                    :class="{ 'is-active': activePage === item.label }"
                    :aria-current="activePage === item.label ? 'page' : undefined"
                    @click="emit('navigate', item.label)"
                >
                    <span class="nav-icon" aria-hidden="true">
                        <svg v-if="item.icon === 'dashboard'" viewBox="0 0 24 24" fill="none">
                            <rect x="4" y="4" width="6" height="6" rx="1" />
                            <rect x="14" y="4" width="6" height="6" rx="1" />
                            <rect x="4" y="14" width="6" height="6" rx="1" />
                            <rect x="14" y="14" width="6" height="6" rx="1" />
                        </svg>
                        <svg v-else-if="item.icon === 'products'" viewBox="0 0 24 24" fill="none">
                            <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
                            <path d="m4.5 7.7 7.5 4.4 7.5-4.4M12 12v9" />
                        </svg>
                        <svg v-else-if="item.icon === 'sales'" viewBox="0 0 24 24" fill="none">
                            <path d="M4 19.5h16M6 15l4-4 3 3 5-7" />
                            <path d="M15 7h3v3" />
                        </svg>
                        <svg v-else viewBox="0 0 24 24" fill="none">
                            <path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3.5Z" />
                            <path d="M14 3.5V8h4M9 12h6M9 16h6" />
                        </svg>
                    </span>
                    <span class="nav-label">{{ item.label }}</span>
                    <span
                        v-if="activePage === item.label"
                        class="nav-active-mark"
                        aria-hidden="true"
                    ></span>
                </button>
            </nav>

            <p class="sidebar-section-label sidebar-section-spaced">Account</p>
            <button
                type="button"
                class="nav-link account-nav-link"
                @click="emit('navigate', 'Dashboard')"
            >
                <span class="nav-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 20a7 7 0 0 1 14 0" />
                    </svg>
                </span>
                <span class="nav-label">My account</span>
            </button>
        </div>

        <div class="sidebar-bottom">
            <span class="status-indicator" aria-hidden="true"></span>
            <span class="nav-label">Workspace ready</span>
        </div>
    </aside>
</template>
