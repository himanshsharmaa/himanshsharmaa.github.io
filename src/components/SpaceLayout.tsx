import type { ReactNode } from 'react';

interface SpaceLayoutProps {
  children: ReactNode;
}

export default function SpaceLayout({ children }: SpaceLayoutProps) {
  return (
    <div className="relative w-full bg-transparent text-white">
      <div className="relative z-20 w-full bg-transparent">{children}</div>
    </div>
  );
}
