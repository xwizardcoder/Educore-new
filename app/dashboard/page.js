// "use client";
// import { useEffect, useState } from "react";
// import { auth, db } from "@/lib/firebase";
// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   doc,
//   updateDoc,
//   query,
//   where,
// } from "firebase/firestore";
// import { onAuthStateChanged, signOut } from "firebase/auth";

// import Form from "../components/Form";
// import Table from "../components/Table";
// import EditModal from "../components/EditModal";
// import ChartBox from "../components/ChartBox";

// export default function Dashboard() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState([]);
//   const [editItem, setEditItem] = useState(null);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (u) => {
//       if (u) {
//         setUser(u);
//         fetchData(u.uid);
//       } else {
//         window.location.href = "/login";
//       }
//       setLoading(false);
//     });

//     return () => unsub();
//   }, []);

//   const fetchData = async (uid) => {
//     const q = query(collection(db, "items"), where("uid", "==", uid));
//     const snap = await getDocs(q);
//     const arr = snap.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));
//     setData(arr);
//   };

//   const addItem = async (item) => {
//     await addDoc(collection(db, "items"), {
//       ...item,
//       uid: user.uid,
//       createdAt: Date.now(),
//     });
//     fetchData(user.uid);
//   };

//   const deleteItem = async (id) => {
//     if (!confirm("Are you sure?")) return;
//     await deleteDoc(doc(db, "items", id));
//     fetchData(user.uid);
//   };

//   const updateItem = async (id, updated) => {
//     await updateDoc(doc(db, "items", id), updated);
//     setEditItem(null);
//     fetchData(user.uid);
//   };

//   if (loading) {
//     return (
//       <div className="h-screen flex items-center justify-center bg-black text-white">
//         Loading...
//       </div>
//     );
//   }

//  return (
//   <div className="flex min-h-screen bg-gray-100 text-gray-900">

  
//     <div className="w-64 bg-white shadow-md hidden md:flex flex-col p-4">
//       <div className="text-xl font-bold mb-6">EduCore</div>

//       <div className="flex flex-col items-center mb-6">
//         <img
//           src=""
//           className="rounded-full w-20 h-20"
//         />
//         <p className="mt-2 font-semibold">{user?.email}</p>
//       </div>

//       <nav className="flex flex-col gap-3">
//         <button className="text-left bg-blue-100 p-2 rounded">
//           Dashboard
//         </button>
//         <button className="text-left p-2 hover:bg-gray-100 rounded">
//           My Courses
//         </button>
//         <button className="text-left p-2 hover:bg-gray-100 rounded">
//           Wishlist
//         </button>
//         <button className="text-left p-2 hover:bg-gray-100 rounded">
//           Settings
//         </button>
//         <button
//           onClick={() => signOut(auth)}
//           className="text-left p-2 text-red-500 hover:bg-red-100 rounded"
//         >
//           Logout
//         </button>
//       </nav>
//     </div>

//     <div className="flex-1 p-4 md:p-8">

    
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-semibold">
//           Welcome back, {user?.email.split("@")[0]}!
//         </h1>
//       </div>

      
//       <input
//         placeholder="Search for courses..."
//         className="w-full p-3 border rounded-lg mb-6"
//       />

     
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        
//         <div className="lg:col-span-2 space-y-6">

          
//           <div className="bg-white p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-3">Continue Learning</h2>

//             <div className="flex flex-col md:flex-row gap-4 items-center">
//               <div className="bg-blue-500 w-full md:w-40 h-24 rounded-lg"></div>

//               <div className="flex-1">
//                 <p className="font-semibold">React JS for Beginners</p>
//                 <p className="text-sm text-gray-500 mb-2">
//                   Progress: 45%
//                 </p>

//                 <div className="w-full bg-gray-200 h-2 rounded">
//                   <div className="bg-blue-500 h-2 w-[45%] rounded"></div>
//                 </div>
//               </div>

//               <button className="bg-blue-500 text-white px-4 py-2 rounded">
//                 Continue
//               </button>
//             </div>
//           </div>

         
//           <div className="bg-white p-4 rounded-xl shadow">
//             <Form addItem={addItem} />
//           </div>


//           <div className="bg-white p-4 rounded-xl shadow overflow-x-auto">
//             <Table
//               data={data}
//               deleteItem={deleteItem}
//               setEditItem={setEditItem}
//             />
//           </div>
//         </div>

       
//         <div className="space-y-6">

        
//           <div className="bg-white p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-3">Progress</h2>
//             <div className="h-48"> 
//               <ChartBox data={data} />
//             </div>
//           </div>

          
//           <div className="bg-white p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-3">My Courses</h2>

//             <div className="space-y-3">
//               <div className="border p-3 rounded">
//                 <p className="font-medium">Web Dev Bootcamp</p>
//                 <p className="text-sm text-gray-500">12h 30m</p>
//               </div>

//               <div className="border p-3 rounded">
//                 <p className="font-medium">Node.js Masterclass</p>
//                 <p className="text-sm text-gray-500">16h</p>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>

      
//       {editItem && (
//         <EditModal item={editItem} updateItem={updateItem} />
//       )}
//     </div>
//   </div>
// );
// }





"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Form from "../components/Form";
import Table from "../components/Table";
import EditModal from "../components/EditModal";
import ChartBox from "../components/ChartBox";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (!u) {
        window.location.href = "/login";
        return;
      }

      setUser(u);

      const q = query(collection(db, "items"), where("uid", "==", u.uid));

      const unsubSnap = onSnapshot(q, (snapshot) => {
        const arr = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        setData(arr);
        setLoading(false);
      });

      return () => unsubSnap();
    });

    return () => unsubAuth();
  }, []);

  const addItem = async (item) => {
    if (!user) return;

    await addDoc(collection(db, "items"), {
      title: item.title,
      uid: user.uid,
      createdAt: Date.now(),
    });
  };

  const deleteItem = async (id) => {
    if (!confirm("Are you sure?")) return;
    await deleteDoc(doc(db, "items", id));
  };

  const updateItem = async (id, updated) => {
    await updateDoc(doc(db, "items", id), updated);
    setEditItem(null);
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900">

      <div className="w-64 bg-white shadow-md hidden md:flex flex-col p-4">
        <div className="text-xl font-bold mb-6">EduCore</div>

        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-300"></div>
          <p className="mt-2 font-semibold">{user?.email}</p>
        </div>

        <nav className="flex flex-col gap-3">
          <button className="text-left bg-blue-100 p-2 rounded">
            Dashboard
          </button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">
            My Courses
          </button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">
            Wishlist
          </button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">
            Settings
          </button>
          <button
            onClick={() => signOut(auth)}
            className="text-left p-2 text-red-500 hover:bg-red-100 rounded"
          >
            Logout
          </button>
        </nav>
      </div>

      <div className="flex-1 p-4 md:p-8">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">
            Welcome back, {user?.email?.split("@")[0]}!
          </h1>
        </div>

        <input
          placeholder="Search..."
          className="w-full p-3 border rounded-lg mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 space-y-6">

            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Continue Learning</h2>

              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="bg-blue-500 w-full md:w-40 h-24 rounded-lg"></div>

                <div className="flex-1">
                  <p className="font-semibold">React JS for Beginners</p>
                  <p className="text-sm text-gray-500 mb-2">Progress: 45%</p>

                  <div className="w-full bg-gray-200 h-2 rounded">
                    <div className="bg-blue-500 h-2 w-[45%] rounded"></div>
                  </div>
                </div>

                <button className="bg-blue-500 text-white px-4 py-2 rounded">
                  Continue
                </button>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <Form addItem={addItem} />
            </div>

            <div className="bg-white p-4 rounded-xl shadow overflow-x-auto">
              <Table
                data={data}
                deleteItem={deleteItem}
                setEditItem={setEditItem}
              />
            </div>

          </div>

          <div className="space-y-6">

            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Progress</h2>
              <div className="h-48">
                <ChartBox data={data} />
              </div>
            </div>

          </div>
        </div>

        {editItem && (
          <EditModal item={editItem} updateItem={updateItem} />
        )}

      </div>
    </div>
  );
}