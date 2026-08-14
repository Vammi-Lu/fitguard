<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import { pages, topLevelPages, activePageName, switchPage } from '@/shared/pages';
import { getCurrentUser, currentUser, initAuth } from '@/features/auth';
import { baseUrl, isMobile } from '@/constants';
import type { PageName } from '@/shared/pages';

import type { User } from '@/entities/user';

import Favicon from '@icon/favicon.svg?component';

onMounted(async () => {
  await initAuth();
});

const visiblePages = computed(() => {
  const result: [PageName, (typeof pages)[PageName]][] = [];

  for (const key in topLevelPages) {
    const page = topLevelPages[key as PageName];

    if (key === 'profile' && !currentUser.value) continue;
    if (key === 'login' && currentUser.value) continue;

    result.push([key as PageName, page]);
  }

  return result;
});

const getPageLabel = (key: string) => {
  if (key === 'profile' && currentUser.value?.displayName?.trim()) {
    return currentUser.value.displayName;
  }

  return pages[key as keyof typeof pages].label;
};

const navBarOpen = ref(false);
const toggleNavBar = () => (navBarOpen.value = !navBarOpen.value);
</script>
<style lang="scss" src="./AppHeader.scss" />

<template>
  <header class="header">
    <button class="header-title__menu" v-if="isMobile" type="button" @click="toggleNavBar">
      <p>—</p>
      <p>—</p>
      <p>—</p>
    </button>
    <a class="header-title-wrapper" :href="`${baseUrl}`">
      <Favicon width="55" />
      <h1 class="header-title__text">Профилактика ожирения</h1>
    </a>
    <nav class="header-nav" :class="{ 'header-nav--open': navBarOpen }">
      <!-- Навигация по сайту -->
      <!-- Используем цикл для генерации ссылок вместо того. что бы вручную описывать каждую -->
      <ul class="header-nav__list">
        <li
          class="header-nav__item"
          :class="{ 'header-nav__item--active': activePageName === key }"
          v-for="[key, page] in visiblePages"
          :key="key"
        >
          <template v-if="page.view">
            <a
              class="header-nav__link"
              :href="`${baseUrl}#${page.path}`"
              @click.prevent="(switchPage(key), (navBarOpen = false))"
            >
              {{ getPageLabel(key) }}
            </a>
          </template>
          <template v-else>
            <span class="header-nav__link">
              {{ page.label }}
            </span>
            <ul class="header-nav__list header-nav__sublist">
              <li
                class="header-nav__subitem"
                :class="{ 'header-nav__subitem--active': activePageName === child }"
                v-for="child in page.children"
                :key="child"
              >
                <a
                  class="header-nav__sublink"
                  :href="`${baseUrl}#${pages[child].path}`"
                  @click.prevent="(switchPage(child), (navBarOpen = false))"
                >
                  {{ pages[child].label }}
                </a>
              </li>
            </ul>
          </template>
        </li>
      </ul>
    </nav>
  </header>
</template>
