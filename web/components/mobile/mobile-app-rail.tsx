import type { ReactNode } from 'react';

type MobileAppRailProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Vertical viewport-locking scroll rail for mobile-native snap experiences.
 * Sized to the space below the 4rem mobile header; child panels use h-full.
 * Desktop layouts should never render inside this container.
 */
export function MobileAppRail({ children, className = '' }: MobileAppRailProps) {
  return (
    <div
      className={`snap-carousel h-[calc(100dvh-4rem)] w-full max-w-full snap-y snap-mandatory overflow-x-clip overflow-y-scroll md:hidden ${className}`}
    >
      {children}
    </div>
  );
}
