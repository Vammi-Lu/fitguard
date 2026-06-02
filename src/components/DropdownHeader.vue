<template>
  <button class="dropdown-header" @click="toggle" :aria-expanded="isOpen">
    <slot></slot>
    <span class="chevron" :class="{ 'is-open': isOpen }">▼</span>
  </button>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import { DROPDOWN_KEY } from '@/shared/keys';

const context = inject(DROPDOWN_KEY);
if (!context) {
  throw new Error('Dropdown component must be used within a Dropdown');
}
const { isOpen, toggle } = context;
</script>
