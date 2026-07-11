"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import AuthForm from "@/components/AuthForm";

export default function AuthScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Redirect user if they are already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/home");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    const provider = new GoogleAuthProvider();

    try {
      await signInWithPopup(auth, provider);
      // Successful login triggers the onAuthStateChanged listener above
    } catch (error: any) {
      console.error("Google Auth error:", error);

      // Handle specific closing/blocking errors gracefully
      if (error.code === "auth/popup-closed-by-user") {
        setErrorMessage("Sign-in window was closed before completion.");
      } else if (error.code === "auth/popup-blocked") {
        setErrorMessage("Sign-in popup was blocked by your browser.");
      } else {
        setErrorMessage("Failed to sign in with Google. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthForm
      onGoogleClick={handleGoogleSignIn}
      isLoading={isLoading}
      errorMessage={errorMessage}
    />
  );
}
