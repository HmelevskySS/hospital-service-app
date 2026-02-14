export const userCredentials = {
  admin: {
    username: 'admin',
    password: 'admin',
  },
  standardUser: {
    username: 'user',
    password: 'user',
  },
} as const;

export type UserRole = keyof typeof userCredentials;
