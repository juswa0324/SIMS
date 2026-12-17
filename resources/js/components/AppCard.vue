<script setup>
defineProps({
    title: {
        type: String,
        default: "",
    },

    bodyClass: {
        type: String,
        default: "",
    },
});
</script>

<template>
    <div class="card">

        <!-- Header -->
        <div
            v-if="$slots.header || title"
            class="card-header"
        >
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <!-- Title -->
                <div v-if="title">
                    <h2 class="text-2xl font-bold text-slate-800 tracking-tight">
                        {{ title }}
                    </h2>
                </div>

                <!-- Header Actions -->
                <slot name="actions" />

            </div>
        </div>

        <!-- Body -->
        <div
            class="card-body"
            :class="bodyClass"
        >
            <slot />
        </div>

    </div>
</template>