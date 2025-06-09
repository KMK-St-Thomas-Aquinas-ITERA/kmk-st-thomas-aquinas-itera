// src/app/admin/layout.jsx
import React from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function AdminLayout({ children }) {
    return (
        <ProtectedRoute>
            {/* Layout ini membungkus semua halaman admin.
              Kita tidak menyertakan Navbar dan Footer publik di sini,
              sehingga mereka tidak akan muncul di halaman admin.
            */}
            {children}
        </ProtectedRoute>
    );
}