import { Order } from '@/types/order';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Circle } from 'lucide-react';
import { calculateSplitEqually, formatCurrency } from '@/lib/calculations';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface EqualSummaryProps {
  order: Order;
  numberOfPeople: number;
}

export function EqualSummary({ order, numberOfPeople }: EqualSummaryProps) {
  const perPerson = calculateSplitEqually(order, numberOfPeople);
  const { paidStatus, togglePaidStatus } = useAppStore();

  return (
    <TooltipProvider>
      <Card className="p-4 sm:p-6">
        <div className="text-center">
          <div className="mb-2 text-xs text-muted-foreground sm:text-sm">
            Total dividido entre {numberOfPeople} comensales
          </div>
          <div className="mb-3 text-2xl font-bold text-primary sm:mb-4 sm:text-3xl">
            {formatCurrency(perPerson, order.currency)}
          </div>
          <div className="text-xs text-muted-foreground sm:text-sm">por comensal</div>
        </div>

        <Separator className="my-4 sm:my-6" />

        <div className="space-y-1.5 sm:space-y-2">
          {Array.from({ length: numberOfPeople }, (_, i) => {
            const personId = `equal-person-${i}`;
            const isPaid = paidStatus[personId] || false;

            return (
              <div
                key={i}
                onClick={() => togglePaidStatus(personId)}
                className={cn(
                  "flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all hover:shadow-sm",
                  isPaid && "bg-green-50 border border-green-300"
                )}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div>
                        {isPaid ? (
                          <CheckCircle className="h-4 w-4 text-green-600 sm:h-5 sm:w-5" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground sm:h-5 sm:w-5" />
                        )}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{isPaid ? "Desmarcar como pagado" : "Marcar como pagado"}</p>
                    </TooltipContent>
                  </Tooltip>
                  <span
                    className={cn(
                      "text-sm sm:text-base",
                      isPaid ? "text-green-700 font-medium" : "text-foreground"
                    )}
                  >
                    Comensal {i + 1}
                    {isPaid && (
                      <span className="ml-2 text-xs text-green-600">✓ Pagado</span>
                    )}
                  </span>
                </div>
                <span
                  className={cn(
                    "text-sm font-semibold sm:text-base",
                    isPaid ? "text-green-700" : "text-foreground"
                  )}
                >
                  {formatCurrency(perPerson, order.currency)}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </TooltipProvider>
  );
}

