import React from "react";
import Login from "./Login";
import Register from "./Register";

export default function AuthForm({ isLogin, setIsLogin }) {
  return (
    <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8 flex flex-col justify-center min-h-[420px]">
      {isLogin ? <Login /> : <Register />}

    
      <p className="text-sm text-center text-gray-600 mt-4">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-green-600 hover:underline font-medium"
        >
          {isLogin ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
}
