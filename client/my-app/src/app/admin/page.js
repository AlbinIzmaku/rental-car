"use client";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <h1 className="p-8 text-3xl font-bold">Admin Dashboard</h1>
    </ProtectedRoute>
  );
}
