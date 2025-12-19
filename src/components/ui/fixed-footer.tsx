import { ReactNode, forwardRef } from 'react';

interface FixedFooterProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl';
}

const MAX_WIDTH_CLASSES = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
};

export const FixedFooter = forwardRef<HTMLDivElement, FixedFooterProps>(
  ({ children, maxWidth = '2xl' }, ref) => {
    return (
      <div
        ref={ref}
        className="fixed bottom-0 left-0 right-0 border-t bg-white p-3 shadow-lg sm:p-4"
      >
        <div className={`mx-auto ${MAX_WIDTH_CLASSES[maxWidth]}`}>
          {children}
        </div>
      </div>
    );
  }
);

FixedFooter.displayName = 'FixedFooter';

