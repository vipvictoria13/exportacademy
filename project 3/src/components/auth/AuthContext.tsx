import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../../config/supabase';

interface User {
  id: string;
  name: string;
  email: string;
  userType: 'parent' | 'academy' | 'admin';
}

interface Child {
  id: string;
  name: string;
  birthYear: string;
  school: string;
  grade: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, userType: 'parent' | 'academy', children?: Child[]) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser({
              id: session.user.id,
              name: parsedUser.name,
              email: session.user.email || parsedUser.email,
              userType: parsedUser.userType
            });
          } catch (error) {
            console.error('Error parsing stored user:', error);
          }
        }
      }

      setIsLoading(false);
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser({
              id: session.user.id,
              name: parsedUser.name,
              email: session.user.email || parsedUser.email,
              userType: parsedUser.userType
            });
          } catch (error) {
            console.error('Error parsing stored user:', error);
          }
        }
      } else {
        setUser(null);
        localStorage.removeItem('user');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log('Attempting login for:', email);
      console.log('Supabase URL:', supabase.supabaseUrl);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        console.error('Login error:', error);
        console.error('Error message:', error.message);
        console.error('Error status:', error.status);
        console.error('Error name:', error.name);
        console.error('Full error object:', JSON.stringify(error, null, 2));
        alert(`Login failed with error: ${error.message}\nCheck console for details`);
        return false;
      }

      if (data.user) {
        const { data: profile, error: profileError } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', data.user.id)
          .maybeSingle();

        if (profileError) {
          console.error('Profile fetch error:', profileError);
        }

        if (profile) {
          await supabase
            .from('user_profiles')
            .update({ last_login: new Date().toISOString() })
            .eq('id', data.user.id);

          const loggedInUser: User = {
            id: data.user.id,
            name: profile.name,
            email: profile.email,
            userType: profile.user_type as 'parent' | 'academy' | 'admin'
          };

          setUser(loggedInUser);
          localStorage.setItem('user', JSON.stringify(loggedInUser));
          return true;
        }

        return false;
      }

      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, userType: 'parent' | 'academy', children?: Child[]): Promise<boolean> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password
      });

      if (error) {
        console.error('Registration error:', error);
        return false;
      }

      if (data.user) {
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert({
            id: data.user.id,
            name,
            email,
            user_type: userType,
            children_count: children?.length || 0,
            status: 'active'
          });

        if (profileError) {
          console.error('Profile creation error:', profileError);
          return false;
        }

        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const newUser = {
          id: data.user.id,
          name,
          email,
          userType,
          children: children || []
        };

        storedUsers.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));

        const loggedInUser: User = {
          id: data.user.id,
          name,
          email,
          userType
        };

        setUser(loggedInUser);
        localStorage.setItem('user', JSON.stringify(loggedInUser));
        return true;
      }

      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};