<script setup lang="ts"></script>

<style lang="scss">
.main {
  flex: 1;
  width: 100%;
  padding-inline: 8rem;
  padding-block: 2.5rem 5rem;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  background-color: $accent-1;
  border-radius: 0.75rem 0.75rem 0 0;

  color: $text-secondary;
  font-size: 1.2rem;

  @media screen and (max-width: 768px) {
    padding-inline: 4rem;
  }

  @media screen and (max-width: 480px) {
    padding-inline: 2rem;
  }
}
</style>

<template>
  <main class="main">
    <slot />
  </main>
</template>
