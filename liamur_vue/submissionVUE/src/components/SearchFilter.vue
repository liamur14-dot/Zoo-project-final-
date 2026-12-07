<script setup>
defineProps({ modelValue: String, count: Number })
defineEmits(['update:modelValue'])
</script>
<template>
    <div class="filter-area">
        <input
        type="search"
        :value="modelValue"
        placeholder="Search by name or species"
        @input="$emit('update:modelValue', $event.target.value)"
        />
        <span>{{ count }} shown</span>
    </div>
</template>