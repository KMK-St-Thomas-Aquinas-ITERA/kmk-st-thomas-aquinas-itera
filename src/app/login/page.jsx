"use client";
import { Loading } from "notiflix";
import React, { useEffect } from "react";
import { UserAuth } from "../../lib/AuthContext";
import { useRouter } from "next/navigation";
import LoginCard from "@/components/loginCard/LoginCard";

export default function Login() {
  const { user, emailPasswordSignIn, loading } = UserAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      Loading.dots();
    } else {
      Loading.remove();
    }

    if (user && !loading) {
      router.push("/admin");
    }
  }, [user, loading, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user) {
    return null;
  }

  return (
    <div className="h-96 md:h-screen w-screen flex flex-col justify-center items-center drop-shadow-2xl p-8 pt-64 md:pt-0">
      <LoginCard emailPasswordSignIn={emailPasswordSignIn} />
    </div>
  );
}
