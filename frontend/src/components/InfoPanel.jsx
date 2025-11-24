import React from "react";

export default function InfoPanel() {
  return (
    <div className="hidden md:flex flex-col justify-center bg-white dark:bg-gray-800 text-gray-800 dark:text-text-light w-1/2 p-12">
      <h1 className="text-4xl font-bold mb-4">Quite Buddy</h1>
      <p className="mb-6 text-lg">
        A clean, distraction-free companion to help you stop smoking. Track progress,
        build habits, and feel better—one calm day at a time.
      </p>

      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span> Simple, focused design
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span> Private by default
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span> Progress tracking
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span> Gentle reminders
        </span>
      </div>

      <footer className="mt-auto text-sm text-gray-500 dark:text-gray-400">
        © 2025 Quite Buddy • A minimal smoking cessation companion
      </footer>
    </div>
  );
}
