import React from 'react';

interface TemplateSkeletonProps {
  variant: string;
}

export default function TemplateSkeleton({ variant }: TemplateSkeletonProps) {
  // Simple full screen loader that looks decent for any template
  return (
    <div className="flex min-h-screen w-screen items-center justify-center bg-black" data-variant={variant}>
       <div className="flex flex-col items-center gap-6">
         <div className="w-16 h-16 rounded-full border-t-2 border-r-2 border-white/20 animate-spin" />
         <div className="text-white/50 font-mono text-sm uppercase tracking-widest">Loading Template</div>
       </div>
    </div>
  );
}
