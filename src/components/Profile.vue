<script setup lang="ts">
import { computed } from 'vue';

import { currentUser, logout } from '@/features/auth';

const registrationDate = computed(() => {
  if (!currentUser.value) return '';
  return new Date(currentUser.value.createdAt).toLocaleString();
});
</script>

<template>
  <section>
    <h1>Профиль</h1>

    <p v-if="!currentUser">
      Пользователь не авторизован.
    </p>

    <template v-else>
      <p>
        <strong>Логин:</strong>
        {{ currentUser.login }}
      </p>

      <p>
        <strong>Отображаемое имя:</strong>
        {{ currentUser.displayName }}
      </p>

      <p>
        <strong>Email:</strong>
        {{ currentUser.email }}
      </p>

      <p>
        <strong>Дата регистрации:</strong>
        {{ registrationDate }}
      </p>

      <button @click="logout">
        Выйти
      </button>
    </template>
  </section>
</template>