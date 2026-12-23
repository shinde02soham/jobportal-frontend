import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {

  const [accessToken, setAccessToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {

    setAccessToken(localStorage.getItem("access"));
    setRefreshToken(localStorage.getItem("refresh"));

    setUser(null);

    setRole(localStorage.getItem("role"));

  }, []);

  const login = (data) => {

    setAccessToken(data.access);
    setRefreshToken(data.refresh);
    setRole(data.role);

    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("role", data.role);

  };

  const logout = () => {

    localStorage.clear();

    setAccessToken(null);
    setRefreshToken(null);
    setUser(null);
    setRole(null);

  };

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        refreshToken,
        user,
        role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;