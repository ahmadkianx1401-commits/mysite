import { createContext, useState, useContext, useEffect, ReactNode } from 'react';

interface User {
  username: string;
  phone?: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  firebaseConfig: any;
  updateFirebaseConfig: (config: any) => void;
  updateAdminCredentials: (username: string, password: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseConfig, setFirebaseConfig] = useState<any>(null);
  
  // Admin credentials state - initialized from storage or defaults
  const [adminCreds, setAdminCreds] = useState(() => {
    const stored = localStorage.getItem('roznameh_admin_creds');
    return stored ? JSON.parse(stored) : { username: '1234', password: '1234' };
  });

  // Load user from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('roznameh_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Check against dynamic Admin Credentials
    if (username === adminCreds.username && password === adminCreds.password) {
      const adminUser: User = { username: 'مدیر کل', role: 'admin' };
      setUser(adminUser);
      localStorage.setItem('roznameh_user', JSON.stringify(adminUser));
      return true;
    }

    // Mock User Login
    const storedUsersStr = localStorage.getItem('roznameh_registered_users');
    if (storedUsersStr) {
      const users = JSON.parse(storedUsersStr);
      const found = users.find((u: any) => u.username === username && u.password === password);
      if (found) {
        const normalUser: User = { username: found.username, phone: found.phone, role: 'user' };
        setUser(normalUser);
        localStorage.setItem('roznameh_user', JSON.stringify(normalUser));
        return true;
      }
    }
    
    return false;
  };

  const register = async (username: string, phone: string, password: string): Promise<boolean> => {
    const storedUsersStr = localStorage.getItem('roznameh_registered_users');
    const users = storedUsersStr ? JSON.parse(storedUsersStr) : [];
    
    // Check if user exists
    if (users.find((u: any) => u.username === username)) {
      return false; 
    }

    const newUser = { username, phone, password, role: 'user', joinedAt: new Date().toLocaleDateString('fa-IR') };
    users.push(newUser);
    localStorage.setItem('roznameh_registered_users', JSON.stringify(users));
    
    // Auto login
    const userObj: User = { username, phone, role: 'user' };
    setUser(userObj);
    localStorage.setItem('roznameh_user', JSON.stringify(userObj));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('roznameh_user');
  };

  const updateFirebaseConfig = (config: any) => {
    setFirebaseConfig(config);
    console.log("Firebase config updated:", config);
  };

  const updateAdminCredentials = (username: string, password: string) => {
    const newCreds = { username, password };
    setAdminCreds(newCreds);
    localStorage.setItem('roznameh_admin_creds', JSON.stringify(newCreds));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAdmin: user?.role === 'admin', 
      login, 
      register, 
      logout,
      firebaseConfig,
      updateFirebaseConfig,
      updateAdminCredentials
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
