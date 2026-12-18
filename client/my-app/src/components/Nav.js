'use client'

import Link from "next/link";
import { useState } from "react";
import { X, Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import A from "./A";

function NavLinks() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };
  return (
    <>
      <A href="/">Home</A>
      <A href="cars">Cars</A>

      {!loading && (
        <>
          {!user ? (
            <>
              <A href="login">Log in</A>

              <A href="/register">Register</A>
            </>
          ) : (
            <>
              <A href="/bookings">Bookings</A>
              <A href="/favorites">Favorites</A>

              {user.role === "admin" && <A href="/admin">Admin</A>}

              <button
                onClick={handleLogout}
                className="rounded-lg border px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          )}
        </>
      )}
    </>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="w-2/3">
        <div className="hidden w-full md:flex justify-between items-center">
          <NavLinks />
        </div>

        <div className="md:hidden text-end">
          <button onClick={toggleNavbar}>{isOpen ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {isOpen && (
        <div className="flex flex-col items-center basis-full">
          <NavLinks />
        </div>
      )}
    </>
  );
}
