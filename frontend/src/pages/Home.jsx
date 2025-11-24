import React from "react";
import Navbar from "../components/Navbar";

export default function Home() {
  const handleClick = () => {
    // You can later open your new component here
    alert("Button clicked! New component will render here.");
  };

  return (
    <div>
      <Navbar />
      <div className="p-8 text-center">
        <h2 className="text-2xl mb-4">Welcome to Home Page</h2>
        <button
          onClick={handleClick}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Open New Component
        </button>
      </div>
    </div>
  );
}
