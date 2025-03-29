"use client";
import { UserAuth } from "../../lib/AuthContext";
import { Loading } from "notiflix";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Admin() {
  const { user, logOut, loading } = UserAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      Loading.dots();
    } else {
      Loading.remove();
    }

    if (!user && !loading) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div>
      <p>Signed In User: {user?.email}</p>
      <button onClick={logOut}>Log Out</button>
    </div>
  );
}
