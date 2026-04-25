"use client";
import { useState } from "react";

export default function Form({ addItem }) {
  const [title, setTitle] = useState("");

  return (
    <div className="mb-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 text-black"
        placeholder="Enter title"
      />

      <button
        onClick={() => {
          addItem({ title });
          setTitle("");
        }}
        className="bg-blue-500 p-2 ml-2"
      >
        Add
      </button>
    </div>
  );
}