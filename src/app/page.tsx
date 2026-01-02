import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <div className="flex h-screen bg-[#0b141a] text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Right Chat Area */}
      <div className="flex-1 flex items-center justify-center bg-[#0b141a] text-gray-400">
        Select a chat to start messaging
      </div>
    </div>
  );
}