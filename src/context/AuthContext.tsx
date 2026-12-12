import * as SecureStore from 'expo-secure-store';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { Session } from '../types/auth';

type Auth = {
  session: Session | null;
  signIn: (path: 'login' | 'register', body: object) => Promise<void>;
  signOut: () => Promise<void>;
};
const Context = createContext<Auth>(null!);
export const useAuth = () => useContext(Context);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);

  const signOut = async () => {
    delete api.defaults.headers.common.Authorization;
    setSession(null);
    await SecureStore.deleteItemAsync('session').catch(() => {});
  };
  const apply = (s: Session) => {
    api.defaults.headers.common.Authorization = `Bearer ${s.token}`;
    setSession(s);
  };
  const signIn = async (path: 'login' | 'register', body: object) => {
    const { data } = await api.post<Session>(`/api/auth/${path}`, body);
    apply(data);
    await SecureStore.setItemAsync('session', JSON.stringify(data)).catch(() => {});
  };

  useEffect(() => {
    SecureStore.getItemAsync('session').then(v => v && apply(JSON.parse(v))).catch(() => {});
    // An expired or invalid token ends the session
    const id = api.interceptors.response.use(undefined, async error => {
      if (error.response?.status === 401 && error.config?.headers?.Authorization) await signOut();
      return Promise.reject(error);
    });
    return () => api.interceptors.response.eject(id);
  }, []);

  return <Context.Provider value={{ session, signIn, signOut }}>{children}</Context.Provider>;
}
