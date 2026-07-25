/**
 * AuthRepository — Data Layer
 *
 * Stub implementation of IAuthRepository.
 * Phase 2 will replace this with full Firebase Authentication integration.
 *
 * For now it uses AsyncStorage to persist a mock user session,
 * so the app shell can be navigated and tested without real auth.
 */

import type { User } from '@/domain/entities/user';
import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import { AsyncStorageSource, STORAGE_KEYS } from '@/data/sources/local/asyncStorageSource';
import { UserModel } from '@/data/models/UserModel';
import { INITIAL_VIRTUAL_BALANCE } from '@/domain/entities/user';

export class AuthRepository implements IAuthRepository {
  private authListeners: Array<(user: User | null) => void> = [];

  async signInWithEmail(email: string, _password: string): Promise<User> {
    // TODO (Phase 2): Replace with Firebase signInWithEmailAndPassword
    const mockUser = this.createMockUser(email);
    await AsyncStorageSource.set(STORAGE_KEYS.USER_CACHE, UserModel.toFirestore(mockUser));
    this.notifyListeners(mockUser);
    return mockUser;
  }

  async signInWithGoogle(): Promise<User> {
    // TODO (Phase 2): Replace with Firebase Google OAuth
    const mockUser = this.createMockUser('demo@alphanxt.app', 'Demo Trader');
    await AsyncStorageSource.set(STORAGE_KEYS.USER_CACHE, UserModel.toFirestore(mockUser));
    this.notifyListeners(mockUser);
    return mockUser;
  }

  async signUp(email: string, _password: string, displayName: string): Promise<User> {
    // TODO (Phase 2): Replace with Firebase createUserWithEmailAndPassword
    const mockUser = this.createMockUser(email, displayName);
    await AsyncStorageSource.set(STORAGE_KEYS.USER_CACHE, UserModel.toFirestore(mockUser));
    this.notifyListeners(mockUser);
    return mockUser;
  }

  async signOut(): Promise<void> {
    await AsyncStorageSource.clearAll();
    this.notifyListeners(null);
  }

  async getCurrentUser(): Promise<User | null> {
    const doc = await AsyncStorageSource.get<ReturnType<typeof UserModel.toFirestore>>(
      STORAGE_KEYS.USER_CACHE,
    );
    if (!doc) return null;
    return UserModel.fromFirestore(doc);
  }

  async sendPasswordResetEmail(_email: string): Promise<void> {
    // TODO (Phase 2): Firebase sendPasswordResetEmail
    return Promise.resolve();
  }

  async sendEmailVerification(): Promise<void> {
    // TODO (Phase 2): Firebase sendEmailVerification
    return Promise.resolve();
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    this.authListeners.push(callback);
    // Immediately emit current state
    this.getCurrentUser().then(callback).catch(() => callback(null));
    return () => {
      this.authListeners = this.authListeners.filter((l) => l !== callback);
    };
  }

  private notifyListeners(user: User | null): void {
    this.authListeners.forEach((l) => l(user));
  }

  private createMockUser(email: string, displayName?: string): User {
    const id = `user_${Date.now()}`;
    return {
      id,
      email,
      displayName: displayName ?? email.split('@')[0] ?? 'Trader',
      virtualBalance: INITIAL_VIRTUAL_BALANCE,
      xp: 0,
      level: 1,
      badges: [],
      isEmailVerified: false,
      hasCompletedOnboarding: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
}
