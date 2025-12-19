import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl';
  className?: string;
}

const MAX_WIDTH_CLASSES = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
};

export function PageContainer({
  children,
  maxWidth = '2xl',
  className = '',
}: PageContainerProps) {
  return (
    <div className="min-h-screen bg-white">
      <div
        className={`mx-auto px-4 py-4 sm:px-5 sm:py-5 md:px-6 md:py-8 ${MAX_WIDTH_CLASSES[maxWidth]} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

