import { CheckCircle } from 'lucide-react';

interface CompleteScreenProps {
  onReset: () => void;
}

export function CompleteScreen({ onReset }: CompleteScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-8">
      <div className="text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 sm:h-16 sm:w-16">
            <CheckCircle className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
          </div>
        </div>
        <h1 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl">
          Mesa cerrada
        </h1>
        <p className="mb-6 text-sm text-muted-foreground sm:mb-8 sm:text-base">
          La cuenta ha sido dividida correctamente
        </p>
        <button
          onClick={onReset}
          className="text-sm text-primary hover:text-primary/90 sm:text-base"
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

