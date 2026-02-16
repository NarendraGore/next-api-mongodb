"use client";

import Link from "next/link";
import FleetLogo from "../logo/fleetlogo";

export default function Navbar() {
  return (
    <nav className="bg-white text-black px-8 py-4 flex justify-between items-center shadow-md">
      {/* Logo */}

   <FleetLogo/>

      {/* Menu */}
      <ul className="flex gap-6 font-medium items-center">
        <li>
          <Link href="/" className="hover:text-gray-300 transition">
            Home
          </Link>
        </li>

        <li>
          <Link href="/productlist" className="hover:text-gray-300 transition">
            Products
          </Link>
        </li>

        <li>
          <Link href="/addproduct" className="hover:text-gray-300 transition">
            Add Product
          </Link>
        </li>

        <li>
          <Link href="/about" className="hover:text-gray-300 transition">
            About
          </Link>
        </li>

        <li>
          <Link href="/contact" className="hover:text-gray-300 transition">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
