import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

export default function AuthForm() {
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b">
        <div className="flex items-center gap-2 font-semibold text-gray-800">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          Quite Buddy
        </div>
        <button className="text-sm font-medium text-gray-500 hover:text-green-600">
          Get started
        </button>
      </header>

      {/* Main content */}
      <main className="flex flex-col lg:flex-row justify-center items-center flex-1 px-6 py-12">
        {/* Left Info Panel */}
        <div className="w-full lg:w-1/2 space-y-6 max-w-lg">
          <span className="inline-flex items-center gap-2 bg-green-50 text-green-600 text-xs font-medium px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            Minimal wellness app
          </span>

          <h1 className="text-4xl font-extrabold text-gray-900">Quite Buddy</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            A clean, distraction-free companion to help you stop smoking. Track
            progress, build habits, and feel better — one calm day at a time.
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="border rounded-lg py-2 px-3 bg-white shadow-sm">
              ❤️ Save health 
            </div>
            <div className="border rounded-lg py-2 px-3 bg-white shadow-sm">
             🌎 Protect Enviroment
            </div>
            <div className="border rounded-lg py-2 px-3 bg-white shadow-sm">
              📈 Progress tracking
            </div>
            <div className="border rounded-lg py-2 px-3 bg-white shadow-sm">
              🕊️ Gentle reminders
            </div>
          </div>
        </div>

        {/* Right Auth Form */}
        <div className="w-full lg:w-1/2 flex justify-center mt-12 lg:mt-0">
          <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm border">
            <h2 className="text-lg font-semibold mb-1 text-gray-900">
              Welcome to Quite Buddy
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Log in or create your account
            </p>

            {/* Tabs */}
            <div className="flex mb-6 bg-gray-100 rounded-lg">
              <Link
                to="/login"
                className={`flex-1 text-center py-2 rounded-lg text-sm font-medium ${
                  isLogin
                    ? "bg-white shadow text-green-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Log in
              </Link>
              <Link
                to="/register"
                className={`flex-1 text-center py-2 rounded-lg text-sm font-medium ${
                  !isLogin
                    ? "bg-white shadow text-green-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Register
              </Link>
            </div>

            <Outlet />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-4 border-t">
        © 2025 Quite Buddy • A minimal smoking cessation companion
      </footer>
    </div>
  );
}
