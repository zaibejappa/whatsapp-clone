"use client";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ChatsPage() {
  const [chats, setChats] = useState<any[]>([]);
  const router = useRouter();
  const uid = auth.currentUser?.uid;

  useEffect(() => {
    if (!uid) return;

    const q = query(
      collection(db, "userChats", uid, "chats"),
      orderBy("updatedAt", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      setChats(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => unsub();
  }, [uid]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Chats</h1>

      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => router.push(`/chat/${chat.userInfo.uid}`)}
          className="p-3 border mb-2 cursor-pointer"
        >
          <div className="font-semibold">{chat.userInfo.uid}</div>
          <div className="text-sm text-gray-500">
            {chat.lastMessage}
          </div>
        </div>
      ))}
    </div>
  );
}