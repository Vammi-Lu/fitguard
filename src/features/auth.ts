import { ref } from 'vue';
import { User, type UserData } from '../entities/user';
import { switchPage } from '@/shared/pages';

const currentUser = ref<User | null>(null);

class UsersDB {
  private dbName = "app-db";
  private storeName = "users";
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 3);
      request.onupgradeneeded = (e) => {
        const db = (e.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: "id" });
        }
      };
      request.onsuccess = () => { this.db = request.result; resolve(); };
      request.onerror = () => reject(request.error);
    });
  }

  private getStore(mode: IDBTransactionMode = "readonly"): IDBObjectStore {
    if (!this.db) throw new Error("DB not initialized");
    return this.db.transaction(this.storeName, mode).objectStore(this.storeName);
  }

  async getAll(): Promise<UserData[]> {
    return new Promise((resolve) => {
      const req = this.getStore().getAll();
      req.onsuccess = () => resolve(req.result as UserData[]);
    });
  }

  async addUser(user: User): Promise<void> {
    const users = await this.getAll();
    if (users.some(u => u.login === user.login)) throw new Error("LOGIN_EXISTS");
    if (users.some(u => u.email === user.email)) throw new Error("EMAIL_EXISTS");

    return new Promise((resolve, reject) => {
      const req = this.getStore("readwrite").add(user.toJSON());
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }
}

export const usersDataBase = new UsersDB();

export function logout(): void {
	setCurrentUser(null);
	switchPage('home');
}

export const isAuthenticated = () => !!currentUser.value;	

export async function getCurrentUser(): Promise<User | null> {
  await usersDataBase.init();

  const currentUserId = localStorage.getItem('currentUserId');

  if (!currentUserId) {
    return null;
  }

  const users = await usersDataBase.getAll();
  const userData = users.find(user => user.id === currentUserId);

  return userData ? new User(userData, true) : null;
}

export async function initAuth(): Promise<void> {
  await usersDataBase.init();

  const id = localStorage.getItem('currentUserId');

  if (!id) {
    currentUser.value = null;
    return;
  }

  const users = await usersDataBase.getAll();
  const userData = users.find(u => u.id === id);

  currentUser.value = userData ? new User(userData, true) : null;
}

export function setCurrentUser(user: User | null): void {
  currentUser.value = user;

  if (user) {
    localStorage.setItem('currentUserId', user.id);
  } else {
    localStorage.removeItem('currentUserId');
  }
}

export { currentUser };