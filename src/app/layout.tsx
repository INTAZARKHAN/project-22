import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Intazar Khan Corporate Website",
  description: "A sophisticated Next.js 15 website structure tailored for global enterprises.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-indigo-900 text-white text-center py-4">
          © {new Date().getFullYear()} Intazar Khan | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
