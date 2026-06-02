<template>
  <div v-show="isOpen" class="dropdown-content">
    <slot></slot>
  </div>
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
