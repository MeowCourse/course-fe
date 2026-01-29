/**
 * Utility functions for authentication and role checking
 */

import type { UserDto } from '@/modules/auth/auth.types';

/**
 * Checks if a user has admin role
 * @param user - The user object, if not provided, checks from localStorage
 * @returns true if user is admin, false otherwise
 */
export function isAdmin(user?: UserDto | null): boolean {
  const effectiveUser = user || getCurrentUser();
  return effectiveUser?.role === 'admin';
}

/**
 * Checks if a user has a specific role
 * @param role - The role to check
 * @param user - The user object, if not provided, checks from localStorage
 * @returns true if user has the role, false otherwise
 */
export function hasRole(role: 'admin' | 'user', user?: UserDto | null): boolean {
  const effectiveUser = user || getCurrentUser();
  return effectiveUser?.role === role;
}

/**
 * Gets the current user from localStorage
 * @returns The user object or null
 */
function getCurrentUser(): UserDto | null {
  if (typeof window === 'undefined') return null;

  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      return JSON.parse(userStr) as UserDto;
    } catch {
      return null;
    }
  }

  return null;
}