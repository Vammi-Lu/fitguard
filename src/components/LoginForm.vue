<script setup lang="ts">
import { computed, ref } from 'vue';

import { User } from '@/entities/user';
import { setCurrentUser, usersDataBase } from '@/features/auth';
import { switchPage } from '@/shared/pages';

const isLoginMode = ref(true);

const login = ref('');
const email = ref('');
const displayName = ref('');
const password = ref('');

const loading = ref(false);
const error = ref('');
const success = ref('');

const buttonText = computed(() =>
  isLoginMode.value ? 'Войти' : 'Зарегистрироваться'
);

function resetMessages() {
  error.value = '';
  success.value = '';
}

async function handleSubmit() {
  resetMessages();
  loading.value = true;

  try {
    await usersDataBase.init();

    if (isLoginMode.value) {
      const users = await usersDataBase.getAll();

      const user = users.find(
        (u) =>
          u.login === login.value ||
          u.email === login.value
      );

      if (!user) {
        throw new Error('USER_NOT_FOUND');
      }

      const restoredUser = new User(user, true);

      if (!restoredUser.verifyPassword(password.value)) {
        throw new Error('INVALID_PASSWORD');
      }

      setCurrentUser(restoredUser);

      success.value = 'Успешный вход';
      switchPage('profile');
    } else {
      const user = new User({
        login: login.value,
        email: email.value,
        displayName: displayName.value,
        password: password.value,
      });

      await usersDataBase.addUser(user);

      setCurrentUser(user);

      success.value = 'Аккаунт создан';
      switchPage('profile');
    }
  } catch (e) {
    const code = e instanceof Error ? e.message : '';

    switch (code) {
      case 'LOGIN_EXISTS':
        error.value = 'Логин уже занят';
        break;

      case 'EMAIL_EXISTS':
        error.value = 'Email уже используется';
        break;

      case 'USER_NOT_FOUND':
        error.value = 'Пользователь не найден';
        break;

      case 'INVALID_PASSWORD':
        error.value = 'Неверный пароль';
        break;

      default:
        error.value = 'Произошла ошибка';
    }
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <h2>
      {{ isLoginMode ? 'Вход' : 'Регистрация' }}
    </h2>

    <div>
      <label for="login">
        {{ isLoginMode ? 'Логин или Email' : 'Логин' }}
      </label>

      <input
        id="login"
        v-model="login"
        type="text"
        required
      />
    </div>

    <div v-if="!isLoginMode">
      <label for="email">
        Email
      </label>

      <input
        id="email"
        v-model="email"
        type="email"
        required
      />
    </div>

    <div v-if="!isLoginMode">
      <label for="displayName">
        Отображаемое имя
      </label>

      <input
        id="displayName"
        v-model="displayName"
        type="text"
        required
      />
    </div>

    <div>
      <label for="password">
        Пароль
      </label>

      <input
        id="password"
        v-model="password"
        type="password"
        required
      />
    </div>

    <p v-if="error">
      {{ error }}
    </p>

    <p v-if="success">
      {{ success }}
    </p>

    <button
      type="submit"
      :disabled="loading"
    >
      {{ loading ? 'Загрузка...' : buttonText }}
    </button>

    <button
      type="button"
      @click="isLoginMode = !isLoginMode"
    >
      {{
        isLoginMode
          ? 'Создать аккаунт'
          : 'У меня уже есть аккаунт'
      }}
    </button>
  </form>
</template>