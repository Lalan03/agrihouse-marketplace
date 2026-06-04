import {
  createContext,
  useEffect,
  useState,
} from "react";

import {
  getProfile,
} from "../services/authService";

import {
  saveToken,
  saveUser,
  removeToken,
  removeUser,
  getUser,
} from "../utils/storage";

export const AuthContext =
  createContext();

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(
      getUser()
    );

  const [loading, setLoading] =
    useState(true);

  const login = (
    token,
    userData
  ) => {
    saveToken(token);

    saveUser(userData);

    setUser(userData);
  };

  const logout = () => {
    removeToken();

    removeUser();

    setUser(null);
  };

  const fetchProfile =
    async () => {
      try {
        const data =
          await getProfile();

        setUser(data.user);

        saveUser(
          data.user
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    if (
      localStorage.getItem(
        "token"
      )
    ) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};