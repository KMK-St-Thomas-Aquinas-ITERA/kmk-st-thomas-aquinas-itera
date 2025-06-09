// src/components/auth/ProtectedRoute.jsx

"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { RefreshCw } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Jika loading selesai dan tidak ada user, redirect ke halaman login
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    // Selama loading, tampilkan spinner
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <RefreshCw className="w-8 h-8 animate-spin text-red-700"/>
            </div>
        );
    }

    // Jika ada user, tampilkan konten halaman admin
    if (user) {
        return <>{children}</>;
    }

    // Jika tidak ada user (dan tidak loading), kembalikan null agar tidak ada yang dirender sebelum redirect
    return null;
};

export default ProtectedRoute;