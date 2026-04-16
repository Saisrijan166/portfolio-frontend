export default function Loading() {
    return (
        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-4 p-6">
            <div className="relative h-12 w-12">
                <div className="absolute inset-0 animate-ping rounded-full bg-white/10"></div>
                <div className="relative h-12 w-12 animate-spin rounded-full border-2 border-zinc-800 border-t-white"></div>
            </div>
            <div className="flex flex-col items-center gap-1">
                <p className="animate-pulse text-lg font-medium text-zinc-200">Loading</p>
                <p className="text-sm text-zinc-500">Preparing your experience...</p>
            </div>
        </div>
    );
}
