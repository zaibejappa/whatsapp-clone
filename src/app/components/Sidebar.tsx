"use client";

import { useRouter } from "next/navigation";

const users = [
  { id: "1", name: "Ali" },
  { id: "2", name: "Ahmed" },
  { id: "3", name: "Usman" },
];

export default function Sidebar() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col bg-[#111b21] text-white">

      {/* Header */}
      <div className="h-14 bg-[#202c33] flex items-center px-4 font-semibold">
        WhatsApp
      </div>

      {/* Search */}
      <div className="p-3">
        <input
          placeholder="Search or start new chat"
          className="w-full bg-[#202c33] text-sm px-4 py-2 rounded-lg outline-none"
        />
      </div>

      {/* Users list */}
      <div className="flex-1 overflow-y-auto">
        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => router.push(`/chat/${user.id}`)}
            className="cursor-pointer hover:bg-[#202c33] p-3 flex items-center gap-3"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center">
              {user.name[0]}
            </div>

            {/* Name */}
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-xs text-gray-400">Last message...</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}