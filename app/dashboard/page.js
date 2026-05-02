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
import { useRouter } from "next/navigation";

import Form from "../components/Form";
import Table from "../components/Table";
import EditModal from "../components/EditModal";
import ChartBox from "../components/ChartBox";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [editItem, setEditItem] = useState(null);

  const router = useRouter();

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

          <button
            onClick={() => router.push("/quiz")}
            className="text-left p-2 hover:bg-gray-100 rounded text-purple-600 font-medium"
          >
            AI Quiz Generator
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
            <div className="bg-white p-5 rounded-xl shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="font-semibold text-lg">
                  Generate Quiz with AI
                </h2>
                <p className="text-sm text-gray-500">
                  Create quizzes instantly from any course description
                </p>
              </div>

              <button
                onClick={() => router.push("/quiz")}
                className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg w-full md:w-auto"
              >
                Generate Quiz
              </button>
            </div>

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