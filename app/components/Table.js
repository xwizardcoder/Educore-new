// "use client";

// export default function Table({ data, deleteItem, setEditItem }) {
//   if (!data.length) {
//     return <p className="text-gray-500">No items yet...</p>;
//   }

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full border rounded-lg overflow-hidden">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="p-3 text-left">Title</th>
//             <th className="p-3 text-left">Amount</th>
//             <th className="p-3 text-left">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {data.map((item) => (
//             <tr key={item.id} className="border-t">
//               <td className="p-3">{item.title}</td>
//               <td className="p-3">{item.amount}</td>

//               <td className="p-3 flex gap-2">
//                 <button
//                   onClick={() => setEditItem(item)}
//                   className="bg-yellow-400 px-3 py-1 rounded text-black"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => deleteItem(item.id)}
//                   className="bg-red-500 text-white px-3 py-1 rounded"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }




"use client";

export default function Table({ data, deleteItem, setEditItem }) {
  if (!data.length) {
    return <p className="text-gray-500">No items yet...</p>;
  }

  return (
    <table className="w-full border">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">Title</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <tr key={item.id} className="border-t">
            <td className="p-3">{item.title}</td>

            <td className="p-3 flex gap-2">
              <button
                onClick={() => setEditItem(item)}
                className="bg-yellow-400 px-3 py-1 rounded text-black"
              >
                Edit
              </button>

              <button
                onClick={() => deleteItem(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}