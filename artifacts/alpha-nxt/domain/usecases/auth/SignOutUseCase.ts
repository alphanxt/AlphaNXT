/**
 * SignOutUseCase — Domain Layer
 *
 * Signs the current user out and clears local session state.
 */

import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';

export class SignOutUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(): Promise<void> {
    return this.authRepository.signOut();
  }
}
