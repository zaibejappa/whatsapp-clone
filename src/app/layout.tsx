import "./globals.css";
import type { Metadata } from "next";
import Sidebar from "./components/Sidebar";

export const metadata: Metadata = {
  title: "WhatsApp Clone",
  description: "WhatsApp Clone App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0b141a] text-white">
        <div className="flex h-screen bg-[#0b141a]">
          
          {/* Sidebar */}
          <div className="w-full md:w-[360px] bg-[#111b21]">
            <Sidebar />
          </div>

          {/* Chat Area */}
          <div className="hidden md:flex flex-1 bg-[#0b141a]">
            {children}
          </div>

        </div>
      </body>
    </html>
  );
}