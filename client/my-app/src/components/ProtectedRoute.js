import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  const isAuthorized =
    user && (!allowedRoles || allowedRoles.includes(user.role));

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (!isAuthorized) {
      router.replace("/");
    }
  }, [user, loading, isAuthorized, router]);

  if (loading || !isAuthorized) {
    return (
      <div className="flex min-h-screen items-center jutify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return children;
}
