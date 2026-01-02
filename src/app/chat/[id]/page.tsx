"use client";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen bg-[#0b141a]">
      
      {/* Header */}
      <div className="h-14 bg-[#202c33] flex items-center px-4">
        <p className="text-white font-medium">User Name</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-gray-300">Messages here...</p>
      </div>

      {/* Input */}
      <div className="h-14 bg-[#202c33] flex items-center px-4">
        <input
          className="flex-1 bg-[#2a3942] text-white px-4 py-2 rounded-full outline-none"
          placeholder="Type a message"
        />
      </div>

    </div>
  );
};