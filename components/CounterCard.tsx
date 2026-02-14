"use client";

import { useState } from "react";

type Props = {
  start: number;
};

export default function CounterCard({ start }: Props) {
  const [count, setCount] = useState(start);

  return (
    <div className="mt-6 p-6 border rounded shadow">
      <h2 className="text-xl font-semibold mb-4">
        Counter Value: {count}
      </h2>

      <div className="flex gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Decrement
        </button>
      </div>

      {count >= 5 && (
        <p className="mt-4 text-green-600 font-semibold">
          You reached 5 or more! ✅
        </p>
      )}
    </div>
  );
}
