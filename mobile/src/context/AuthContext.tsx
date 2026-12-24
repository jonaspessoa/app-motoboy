import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../types';

/**
 * Autenticação demonstrativa do protótipo (sem backend).
 * Próximo passo: API do App-Motoboy-Back + token seguro.
 */
interface AuthContextValue {
  user: User | null;
  signIn: (nome: string, email: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  signIn: () => {},
  signOut: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signIn: (nome, email) => setUser({ nome, email }),
      signOut: () => setUser(null),
    }),
    [user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
