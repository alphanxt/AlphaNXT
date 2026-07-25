/**
 * IAuthRepository — Domain Layer
 *
 * Repository interface for all authentication operations.
 * Concrete implementations live in data/repositories/.
 */

import type { User } from '@/domain/entities/user';

export interface IAuthRepository {
  /** Sign in with email and password */
  signInWithEmail(email: string, password: string): Promise<User>;

  /** Sign in using Google OAuth */
  signInWithGoogle(): Promise<User>;

  /** Create a new account and provision ₹1,00,000 virtual balance */
  signUp(email: string, password: string, displayName: string): Promise<User>;

  /** Sign the current user out */
  signOut(): Promise<void>;

  /** Return the currently authenticated user, or null */
  getCurrentUser(): Promise<User | null>;

  /** Send a password reset email */
  sendPasswordResetEmail(email: string): Promise<void>;

  /** Send an email verification link to the current user */
  sendEmailVerification(): Promise<void>;

  /** Listen for auth state changes — returns an unsubscribe function */
  onAuthStateChanged(callback: (user: User | null) => void): () => void;
}
