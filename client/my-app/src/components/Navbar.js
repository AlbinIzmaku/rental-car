"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          CarRental
        </Link>

        {/* Main navigation */}
        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link href="/cars" className="text-gray-700 hover:text-blue-600">
            Cars
          </Link>

          {!loading && (
            <>
              {!user ? (
                <>
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-blue-600"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/bookings"
                    className="text-gray-700 hover:text-blue-600"
                  >
                    My Bookings
                  </Link>

                  <Link
                    href="/favorites"
                    className="text-gray-700 hover:text-blue-600"
                  >
                    Favorites
                  </Link>

                  {user.role === "admin" && (
                    <Link href="/admin" className="font-medium text-blue-600">
                      Admin Dashboard
                    </Link>
                  )}

                  <span className="font-medium text-gray-800">{user.name}</span>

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
        </div>
      </nav>
    </header>
  );
}
