"use client";
import React from "react";

export default function LoginPage() {
  async function handleDemo() {
    await fetch("/api/auth/demo", { method: "POST" });
    // reload to pick up cookie & redirect
    window.location.href = "/dashboard";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Buyer Leads
        </h1>
        <p className="text-gray-600 mb-6">Sign in to continue with a demo account</p>

        <button
          onClick={handleDemo}
          className="w-full py-2.5 px-4 bg-blue-600 text-white font-medium rounded-xl 
                     hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 
                     transition duration-200"
        >
          Login as Demo User
        </button>

        <p className="mt-6 text-xs text-gray-500">
          No account needed — try the demo version instantly.
        </p>
      </div>
    </div>
  );
}
