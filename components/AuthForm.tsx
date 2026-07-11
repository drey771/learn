"use client";

import React from "react";

interface AuthFormProps {
  onGoogleClick: () => void;
  isLoading: boolean;
  errorMessage: string | null;
}

export default function AuthForm({
  onGoogleClick,
  isLoading,
  errorMessage,
}: AuthFormProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-md text-center">
        <div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access your dashboard
          </p>
        </div>

        {errorMessage && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-700 border border-red-200 text-left">
            {errorMessage}
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            disabled={isLoading}
            onClick={onGoogleClick}
            className="flex w-full items-center justify-center gap-3 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60"
          >
            {/* Minimalist Inline Google Icon */}
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11C18.281 1.045 15.45 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.854 11.57-11.79 0-.795-.085-1.4-.195-1.925H12.24z"
              />
            </svg>
            <span>{isLoading ? "Connecting..." : "Continue with Google"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
