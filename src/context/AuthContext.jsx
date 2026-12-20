import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "traceit-user";

function readUser() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveUser(user) {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Keep the current session usable when browser storage is unavailable.
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  const value = useMemo(() => ({
    user,
    login: ({ name, email }) => {
      const nextUser = {
        id: `user-${email.trim().toLowerCase()}`,
        name: name?.trim() || email.split("@")[0],
        email: email.trim().toLowerCase(),
      };
      setUser(nextUser);
      saveUser(nextUser);
      return nextUser;
    },
    updateProfile: (updates) => {
      setUser((current) => {
        const nextUser = { ...current, ...updates };
        saveUser(nextUser);
        return nextUser;
      });
    },
    logout: () => {
      setUser(null);
      saveUser(null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
