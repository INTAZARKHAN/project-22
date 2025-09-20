"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-indigo-900 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold tracking-wide">Intazar Corp</h1>
        <ul className="flex space-x-6">
          <li><Link href="/" className="hover:text-yellow-400 transition">Home</Link></li>
          <li><Link href="/about" className="hover:text-yellow-400 transition">About</Link></li>
          <li><Link href="/services" className="hover:text-yellow-400 transition">Services</Link></li>
          <li><Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
