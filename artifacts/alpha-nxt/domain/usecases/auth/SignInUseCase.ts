/**
 * SignInUseCase — Domain Layer
 *
 * Validates credentials and delegates to the auth repository.
 */

import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import type { User } from '@/domain/entities/user';

export class SignInUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(email: string, password: string): Promise<User> {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    return this.authRepository.signInWithEmail(trimmedEmail, password);
  }
}
