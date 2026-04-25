// "use client";
// import { useState } from "react";

// export default function Form({ addItem }) {
//   const [title, setTitle] = useState("");

//   return (
//     <div className="mb-4">
//       <input
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         className="p-2 text-black"
//         placeholder="Enter title"
//       />

//       <button
//         onClick={() => {
//           addItem({ title });
//           setTitle("");
//         }}
//         className="bg-blue-500 p-2 ml-2"
//       >
//         Add
//       </button>
//     </div>
//   );
// }



"use client";
import { useState } from "react";

export default function Form({ addItem }) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;

    addItem({ title });
    setTitle("");
  };

  return (
    <div className="mb-4 flex gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 border rounded text-black flex-1"
        placeholder="Enter task..."
      />

      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
  );
}