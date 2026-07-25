/**
 * SignUpUseCase — Domain Layer
 *
 * Validates registration inputs and delegates to the auth repository.
 * Every new account receives ₹1,00,000 in virtual trading balance.
 */

import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import type { User } from '@/domain/entities/user';

export class SignUpUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(
    email: string,
    password: string,
    confirmPassword: string,
    displayName: string,
  ): Promise<User> {
    const trimmedName = displayName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || trimmedName.length < 2) {
      throw new Error('Display name must be at least 2 characters.');
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }
    if (password !== confirmPassword) {
      throw new Error('Passwords do not match.');
    }

    return this.authRepository.signUp(trimmedEmail, password, trimmedName);
  }
}
