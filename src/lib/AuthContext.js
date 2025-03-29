"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateCurrentUser,
} from "firebase/auth";
import { auth } from "../config/firebase";
import { Notify } from "notiflix";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const emailPasswordSignIn = async (email, password) => {
    setLoading(true);

    await signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        setLoading(false);
        Notify.success("Login berhasil, selamat datang!");
      })
      .catch((e) => {
        let error = "";
        if (e.code === "auth/invalid-credential") {
          error = "Username atau password salah";
        } else {
          error = e.message;
        }

        Notify.failure(error);
        setLoading(false);
      });
  };

  const logOut = () => {
    signOut(auth);
    Notify.success("Logout berhasil, selamat tinggal!");
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe;
  }, [user]);

  return (
    <AuthContext.Provider
      value={{ user, emailPasswordSignIn, logOut, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const UserAuth = () => {
  return useContext(AuthContext);
};
