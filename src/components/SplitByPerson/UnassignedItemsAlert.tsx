import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

interface UnassignedItemsAlertProps {
  count: number;
}

export function UnassignedItemsAlert({ count }: UnassignedItemsAlertProps) {
  if (count === 0) return null;

  return (
    <Card className="mb-4 border-orange-200 bg-orange-50 p-3 sm:mb-6 sm:p-4">
      <div className="flex items-start gap-2 sm:gap-3">
        <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary sm:h-5 sm:w-5" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-foreground sm:text-base">
            Productos sin asignar
          </h3>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Hay {count} producto(s) que aún no han sido asignados a ningún comensal
          </p>
        </div>
      </div>
    </Card>
  );
}

