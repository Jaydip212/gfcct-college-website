import type { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-deep px-2 py-2 sm:px-4 sm:py-4 lg:px-6 lg:py-6">
      <div className="mx-auto w-full max-w-[1480px] overflow-clip rounded-[22px] bg-cream shadow-[0_50px_120px_-60px_rgba(0,0,0,0.8)] sm:rounded-[30px] lg:rounded-[38px]">
        {children}
      </div>
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
  );
}
