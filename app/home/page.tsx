"use client";

import AuthGuard from "@/components/AuthGuard"; // Adjust path based on your folders
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function HomePage() {
  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Your AuthGuard or /auth page listener will catch the sign-out and handle routing
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <AuthGuard>
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-24">
        <div className="rounded-xl bg-white p-8 shadow-md text-center max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to the App! 🎉
          </h1>
          <p className="text-gray-600 mb-6">
            This is a highly secure, protected route. Only signed-in users can
            see this screen.
          </p>

          <button
            onClick={handleLogout}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition"
          >
            Sign Out
          </button>
        </div>
      </main>
    </AuthGuard>
  );
}
