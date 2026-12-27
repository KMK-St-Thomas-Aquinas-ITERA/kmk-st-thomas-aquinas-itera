import React from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";

export const metadata = {
  title: "Dashboard Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
