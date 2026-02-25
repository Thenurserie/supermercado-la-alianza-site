import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

// TODO: Wire up to Directus
interface User {
  id: string;
  email?: string;
}

interface AdminAuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = sessionStorage.getItem('admin_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      const adminPath = window.location.pathname.startsWith('/admin');
      if (adminPath && session?.user) {
        setUser(session.user);
        sessionStorage.setItem('admin_user', JSON.stringify(session.user));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    if (data.user) {
      setUser(data.user);
      sessionStorage.setItem('admin_user', JSON.stringify(data.user));
    }
  };

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
    if (data.user) {
      setUser(data.user);
      sessionStorage.setItem('admin_user', JSON.stringify(data.user));
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    sessionStorage.removeItem('admin_user');
  };

  return (
    <AdminAuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
