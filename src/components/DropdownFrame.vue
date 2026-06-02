<template>
  <div class="dropdown">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { provide, ref, watch } from 'vue';
import { DROPDOWN_KEY } from '@/shared/keys';

const props = defineProps<{ open?: boolean }>();
const isOpen = ref(props.open || false);
const toggle = () => (isOpen.value = !isOpen.value);

provide(DROPDOWN_KEY, { isOpen, toggle });

watch(() => props.open, (v) => { if (v !== undefined) isOpen.value = v; });
</script>
