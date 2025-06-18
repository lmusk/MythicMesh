export enum StaticKey {
  EXAMPLE = 'EXAMPLE',
}

export enum DynamicKey {
  USER = 'USER',
  SESSION = 'SESSION',
  LOGIN_ATTEMPTS = 'LOGIN_ATTEMPTS',
  LOCKOUT = 'LOCKOUT',
  RATE_LIMIT = 'RATE_LIMIT',
  ADMIN_PERMISSIONS = 'ADMIN_PERMISSIONS',
}

export type DynamicKeyType = `${DynamicKey}_${string}`;

export function getDynamicKey(type: DynamicKey, suffix: string): DynamicKeyType {
  return `${type}_${suffix}`;
}

export const UserCacheKeys = {
  byId: (id: string | number) => getDynamicKey(DynamicKey.USER, `id:${id}`),
  byEmail: (email: string) => getDynamicKey(DynamicKey.USER, `email:${email.toLowerCase()}`),
  permissions: (userId: string) => getDynamicKey(DynamicKey.ADMIN_PERMISSIONS, userId),
};

export const SessionCacheKeys = {
  byId: (sessionId: string) => getDynamicKey(DynamicKey.SESSION, sessionId),
  byUserId: (userId: string) => getDynamicKey(DynamicKey.SESSION, `user:${userId}`),
};

export const SecurityCacheKeys = {
  loginAttempts: (email: string) => getDynamicKey(DynamicKey.LOGIN_ATTEMPTS, email.toLowerCase()),
  lockout: (email: string) => getDynamicKey(DynamicKey.LOCKOUT, email.toLowerCase()),
  rateLimit: (identifier: string) => getDynamicKey(DynamicKey.RATE_LIMIT, identifier),
};