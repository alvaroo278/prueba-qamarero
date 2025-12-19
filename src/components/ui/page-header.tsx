import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description?: string;
  onBack?: () => void;
}

export function PageHeader({ title, description, onBack }: PageHeaderProps) {
  return (
    <>
      {onBack && (
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground sm:mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>
      )}

      <div className="mb-4 sm:mb-6">
        <h1 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
    </>
  );
}

