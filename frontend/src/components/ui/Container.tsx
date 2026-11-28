import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ContainerSize = 'narrow' | 'default' | 'wide';

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[1400px]',
};

export function Container({ children, size = 'default', className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12', sizeClasses[size], className)}>
      {children}
    </div>
  );
}
