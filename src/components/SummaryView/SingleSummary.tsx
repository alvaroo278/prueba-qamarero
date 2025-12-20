import { Order } from "@/types/order";
import { Card } from "@/components/ui/card";
import { CheckCircle, Circle } from "lucide-react";
import { calculateOrderTotal, formatCurrency } from "@/lib/calculations";
import { useAppStore } from "@/store/appStore";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SingleSummaryProps {
  order: Order;
}

export function SingleSummary({ order }: SingleSummaryProps) {
  const orderTotal = calculateOrderTotal(order);
  const { paidStatus, togglePaidStatus } = useAppStore();
  const personId = "single-payer";
  const isPaid = paidStatus[personId] || false;

  return (
    <TooltipProvider>
      <Card
        className={cn(
          "p-4 sm:p-6 cursor-pointer transition-all hover:shadow-md",
          isPaid && "bg-green-50 border-green-300"
        )}
        onClick={() => togglePaidStatus(personId)}
      >
        <div className="text-center">
          <div className="mb-2 text-xs text-muted-foreground sm:text-sm">
            Total a pagar
          </div>
          <div className="mb-3 flex items-center justify-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  {isPaid ? (
                    <CheckCircle className="h-8 w-8 text-green-600 sm:h-10 sm:w-10" />
                  ) : (
                    <Circle className="h-8 w-8 text-muted-foreground sm:h-10 sm:w-10" />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{isPaid ? "Desmarcar como pagado" : "Marcar como pagado"}</p>
              </TooltipContent>
            </Tooltip>
            <div
              className={cn(
                "text-2xl font-bold sm:text-3xl",
                isPaid ? "text-green-700" : "text-primary"
              )}
            >
              {formatCurrency(orderTotal, order.currency)}
            </div>
          </div>
          <div className="text-xs text-muted-foreground sm:text-sm">
            Una persona paga toda la cuenta
          </div>
          {isPaid && (
            <div className="mt-3 text-sm font-medium text-green-600">
              ✓ Pagado
            </div>
          )}
        </div>
      </Card>
    </TooltipProvider>
  );
}
