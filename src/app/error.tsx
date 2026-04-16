'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw, Home } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Unhandled runtime error:', error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
            <div className="relative mb-6">
                <div className="absolute inset-0 animate-pulse rounded-full bg-red-500/20 blur-xl"></div>
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                    <AlertCircle size={40} />
                </div>
            </div>

            <h1 className="mb-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Something went wrong
            </h1>
            <p className="mb-8 max-w-md text-zinc-400">
                We encountered an unexpected error. This has been logged, and we're working to fix it.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
                <button
                    onClick={reset}
                    className="group flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-medium text-black transition-all hover:bg-zinc-200 active:scale-95"
                >
                    <RefreshCcw size={18} className="transition-transform group-hover:rotate-180" />
                    Try Again
                </button>
                <a
                    href="/"
                    className="flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 px-6 py-3 font-medium text-white transition-all hover:bg-zinc-800 active:scale-95"
                >
                    <Home size={18} />
                    Go Home
                </a>
            </div>

            {error.digest && (
                <p className="mt-8 text-xs font-mono text-zinc-600">
                    Ref: {error.digest}
                </p>
            )}
        </div>
    );
}
