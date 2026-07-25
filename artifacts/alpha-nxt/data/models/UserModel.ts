/**
 * UserModel — Data Layer
 *
 * Handles serialisation/deserialisation between the User domain entity
 * and the Firestore document format.
 */

import type { User } from '@/domain/entities/user';
import { INITIAL_VIRTUAL_BALANCE } from '@/domain/entities/user';

/** Shape of the Firestore `users/{uid}` document */
export interface UserDocument {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  virtualBalance: number;
  xp: number;
  level: number;
  badges: string[];
  isEmailVerified: boolean;
  hasCompletedOnboarding: boolean;
  /** Unix timestamp (ms) */
  createdAt: number;
  updatedAt: number;
}

export class UserModel {
  /** Convert a Firestore document to a User domain entity */
  static fromFirestore(doc: UserDocument): User {
    return {
      id: doc.id,
      email: doc.email,
      displayName: doc.displayName,
      photoURL: doc.photoURL,
      virtualBalance: doc.virtualBalance,
      xp: doc.xp,
      level: doc.level,
      badges: doc.badges,
      isEmailVerified: doc.isEmailVerified,
      hasCompletedOnboarding: doc.hasCompletedOnboarding,
      createdAt: new Date(doc.createdAt),
      updatedAt: new Date(doc.updatedAt),
    };
  }

  /** Convert a User domain entity to a Firestore document */
  static toFirestore(user: User): UserDocument {
    const now = Date.now();
    return {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      virtualBalance: user.virtualBalance,
      xp: user.xp,
      level: user.level,
      badges: user.badges,
      isEmailVerified: user.isEmailVerified,
      hasCompletedOnboarding: user.hasCompletedOnboarding,
      createdAt: user.createdAt.getTime(),
      updatedAt: now,
    };
  }

  /** Create a default Firestore document for a newly registered user */
  static createDefault(
    id: string,
    email: string,
    displayName: string,
  ): UserDocument {
    const now = Date.now();
    return {
      id,
      email,
      displayName,
      virtualBalance: INITIAL_VIRTUAL_BALANCE,
      xp: 0,
      level: 1,
      badges: [],
      isEmailVerified: false,
      hasCompletedOnboarding: false,
      createdAt: now,
      updatedAt: now,
    };
  }
}
