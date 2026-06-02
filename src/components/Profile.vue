<script setup lang="ts">
import { computed } from 'vue';

import { currentUser, logout } from '@/features/auth';

const registrationDate = computed(() => {
  if (!currentUser.value) return '';
  return new Date(currentUser.value.createdAt).toLocaleString();
});
</script>

<style lang="scss">
.profile {
  margin-block: 5rem;
  display: flex;
  flex-direction: column;
  gap: 0,25rem;

  .logout-btn {
    width: 5rem;
    margin-top: 1rem;
  }
}
</style>

<template>
  <div class="profile">
    <h1>{{ currentUser ? currentUser.displayName : 'Профиль' }}</h1>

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

      <button @click="logout" class="logout-btn" type="button">
        Выйти
      </button>
    </template>
  </div>
</template>