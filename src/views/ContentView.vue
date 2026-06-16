<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  ref,
  watchEffect,
  type Component,
  type DefineComponent,
} from 'vue';

const props = defineProps<{
  articleData?: () => Promise<{ default: DefineComponent; frontmatter: Record<string, unknown> }>;
  componentData?: () => Promise<{ default: Component }>;
}>();

const PageComponent = computed(() => {
  const currentData = props.articleData || props.componentData;
  return currentData ? defineAsyncComponent(currentData) : null;
});
</script>

<template>
  <article class="content-view__body">
    <main class="content-view__main">
      <component :is="PageComponent" v-if="PageComponent" />
    </main>
  </article>
</template>
