export interface UserData {
  id: string;
  createdAt: string;
  login: string;
  email: string;
  displayName: string;
  passwordHash: string;
}

export class User {
  public readonly id: string;
  public readonly createdAt: string;
  public login: string;
  public email: string;
  public displayName: string;
  private passwordHash: string;

  constructor(data: Partial<UserData> & { password?: string }, isAlreadyHashed = false) {
    this.id = data.id ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
    this.createdAt = data.createdAt ?? new Date().toISOString();
    this.login = data.login ?? '';
    this.email = data.email ?? '';
    this.displayName = data.displayName ?? '';
    this.passwordHash = isAlreadyHashed && data.passwordHash 
      ? data.passwordHash 
      : this.hash(data.password ?? '');
  }

  private hash(password: string): string {
    return btoa(password);
  }

  public verifyPassword(password: string): boolean {
    return this.hash(password) === this.passwordHash;
  }

  public toJSON(): UserData {
    return {
      id: this.id,
      createdAt: this.createdAt,
      login: this.login,
      email: this.email,
      displayName: this.displayName,
      passwordHash: this.passwordHash,
    };
  }
}