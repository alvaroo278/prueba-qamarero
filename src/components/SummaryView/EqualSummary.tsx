import { Order } from '@/types/order';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Users } from 'lucide-react';
import { calculateSplitEqually, formatCurrency } from '@/lib/calculations';

interface EqualSummaryProps {
  order: Order;
  numberOfPeople: number;
}

export function EqualSummary({ order, numberOfPeople }: EqualSummaryProps) {
  const perPerson = calculateSplitEqually(order, numberOfPeople);

  return (
    <Card className="p-4 sm:p-6">
      <div className="text-center">
        <div className="mb-2 text-xs text-muted-foreground sm:text-sm">
          Total dividido entre {numberOfPeople} personas
        </div>
        <div className="mb-3 text-2xl font-bold text-primary sm:mb-4 sm:text-3xl">
          {formatCurrency(perPerson, order.currency)}
        </div>
        <div className="text-xs text-muted-foreground sm:text-sm">por persona</div>
      </div>

      <Separator className="my-4 sm:my-6" />

      <div className="space-y-1.5 sm:space-y-2">
        {Array.from({ length: numberOfPeople }, (_, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Users className="h-3.5 w-3.5 text-muted-foreground sm:h-4 sm:w-4" />
              <span className="text-sm text-foreground sm:text-base">
                Persona {i + 1}
              </span>
            </div>
            <span className="text-sm font-semibold text-foreground sm:text-base">
              {formatCurrency(perPerson, order.currency)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

