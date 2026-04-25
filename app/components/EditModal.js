"use client";
import { useEffect, useState } from "react";

export default function EditModal({ item, updateItem, closeModal }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (item) setTitle(item.title || "");
  }, [item]);

  const handleSave = async () => {
    if (!title.trim()) return;

    await updateItem(item.id, { title: title.trim() });
    closeModal();
  };

  const handleCancel = () => {
    closeModal();
  };

  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white text-black p-6 rounded-lg w-[320px]">

        <h2 className="mb-3 font-semibold">Edit Item</h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full rounded mb-4"
        />

        <div className="flex justify-between">

          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-4 py-1 rounded"
          >
            Save
          </button>

          <button
            onClick={handleCancel}
            className="text-gray-600"
          >
            Cancel
          </button>

        </div>
      </div>
    </div>
  );
}