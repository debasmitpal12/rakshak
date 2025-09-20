import React from "react";

export default function AuthForm({ title, fields, buttonText, onSubmit }) {
  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-sm sm:max-w-md">
      <h2 className="text-2xl font-extrabold text-center mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
        {title}
      </h2>
      <form onSubmit={onSubmit} className="space-y-4">
        {fields.map((f, i) => (
          <input
            key={i}
            name={f.name}
            type={f.type}
            placeholder={f.placeholder}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        ))}
        <button className="w-full py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition">
          {buttonText}
        </button>
      </form>
    </div>
  );
}
