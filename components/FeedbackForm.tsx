"use client";

import { useState } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2 || message.trim().length < 5) {
      alert("Name must be at least 2 characters and message at least 5 characters.");
      return;
    }

    setSubmitted(true);
    setName("");
    setMessage("");
  };

  return (
    <div className="mt-6 p-6 border rounded shadow max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />

        <textarea
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Submit
        </button>
      </form>

      {submitted && (
        <p className="mt-4 text-green-600 font-semibold">
          Thank you for your feedback! ✅
        </p>
      )}
    </div>
  );
}
