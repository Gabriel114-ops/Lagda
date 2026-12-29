import { createContext, useContext, useState, type ReactNode } from "react";

interface AuthUser {
  idNumber: string;
  name: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (idNumber: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const STORAGE_KEY = "lagda_user";

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    return parsed?.idNumber ? parsed : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser);

  const login = (idNumber: string, password: string) => {
    const trimmedId = idNumber.trim();
    if (!trimmedId) {
      return { ok: false, error: "Please enter your ID Number." };
    }
    if (!password) {
      return { ok: false, error: "Please enter your password." };
    }

    const nextUser: AuthUser = {
      idNumber: trimmedId,
      name: `Student ${trimmedId}`,
    };
    setUser(nextUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
