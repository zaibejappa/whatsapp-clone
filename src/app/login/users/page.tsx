"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth, db } from "../../firebase/config";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snap) => {
      const list: any[] = [];
      snap.forEach((doc) => {
        if (doc.id !== auth.currentUser?.uid) {
          list.push({ id: doc.id, ...doc.data() });
        }
      });
      setUsers(list);
    });

    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <div className="h-screen bg-gray-100 p-4">
      <div className="flex justify-between mb-4">
        <h1 className="font-bold text-xl">Users</h1>
        <button onClick={logout} className="text-red-500">
          Logout
        </button>
      </div>

      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => router.push(`/chat/${user.id}`)}
          className="bg-white p-3 rounded mb-2 cursor-pointer"
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}