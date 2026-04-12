'use client';

import dynamic from 'next/dynamic';

const DFDFlow = dynamic(() => import('@/components/dfd-flow'), {
  ssr: false,
  loading: () => (
    <div className="w-screen h-screen flex items-center justify-center bg-background flex-col gap-4">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-extrabold text-lg animate-pulse shadow-lg shadow-blue-500/20">
        UBH
      </div>
      <div className="text-sm text-muted-foreground font-medium">
        Memuat Data Flow Diagram...
      </div>
    </div>
  ),
});

export default function Home() {
  return <DFDFlow />;
}
