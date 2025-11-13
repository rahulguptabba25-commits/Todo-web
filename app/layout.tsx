"use client";
import Sidebar from "@/components/layoututils/Sidebar";
import { useState } from "react";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [btn, toglbtn] = useState(false);
  // const menuItems = ["Home", "About", "Contact"];
  return (
    <html>
      <head>
        <title>Todo App</title>
      </head>
      <body className="p-4">

        <div
          className={`fixed top-0 left-0 h-full bg-white transition-all duration-300 z-9 ${
            btn ? "w-[318px]" : "w-[48px]"
          }`}
        ></div>

          <div
            className={`fixed top-0 left-0 z-10 w-[300px] rounded-[14px] h-[96vh] bg-gradient-to-br from-blue-100 via-gray-200 to-gray-200 px-4 py-4 mt-4   transform transition-transform duration-300 ${
              btn ? "translate-x-0 ml-[18px]" : "-translate-x-[252px]"
            }`}
          >
            <Sidebar onClose={() => toglbtn(!btn)} />
          </div>

          <main
            className={`p-2`}
          >
            {children}
          </main>

      </body>
    </html>
  );
}
