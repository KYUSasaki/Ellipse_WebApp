import React from 'react';
import { useAuth } from '../context/AuthContext';

const LoadingSpinner = () => {
    const { loading } = useAuth(); 
    if (!loading) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-primary)]/70 z-[999]">
            <div className="w-12 h-12 border-4 border-t-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );
};

export default LoadingSpinner;

