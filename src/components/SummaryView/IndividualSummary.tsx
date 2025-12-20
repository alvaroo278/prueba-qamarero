import { Order, Comensal, ItemAssignment } from "@/types/order";
import { Card } from "@/components/ui/card";
import { CheckCircle, Circle } from "lucide-react";
import { calculatePersonTotals, formatCurrency } from "@/lib/calculations";
import { useAppStore } from "@/store/appStore";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface IndividualSummaryProps {
  order: Order;
  people: Comensal[];
  assignments: ItemAssignment[];
}

export function IndividualSummary({
  order,
  people,
  assignments,
}: IndividualSummaryProps) {
  const comensalTotals = calculatePersonTotals(order, people, assignments);
  const { paidStatus, togglePaidStatus } = useAppStore();

  return (
    <TooltipProvider>
      <div className="space-y-3 sm:space-y-4">
        {comensalTotals.map((comensalTotal) => {
          const isPaid = paidStatus[comensalTotal.comensalId] || false;

          return (
            <Card
              key={comensalTotal.comensalId}
              className={cn(
                "p-3 sm:p-4 md:p-6 transition-all cursor-pointer hover:shadow-md",
                isPaid && "bg-green-50 border-green-300"
              )}
              onClick={() => togglePaidStatus(comensalTotal.comensalId)}
            >
              <div className="mb-3 flex items-center justify-between sm:mb-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div>
                        {isPaid ? (
                          <CheckCircle className="h-5 w-5 text-green-600 sm:h-6 sm:w-6" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground sm:h-6 sm:w-6" />
                        )}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        {isPaid
                          ? "Desmarcar como pagado"
                          : "Marcar como pagado"}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="flex flex-col">
                    <h3
                      className={cn(
                        "text-sm font-semibold sm:text-base",
                        isPaid ? "text-green-700" : "text-foreground"
                      )}
                    >
                      {comensalTotal.comensalName}
                    </h3>
                    {isPaid && (
                      <span className="text-xs text-green-600 font-medium">
                        Pagado ✓
                      </span>
                    )}
                  </div>
                </div>
                <span
                  className={cn(
                    "text-lg font-bold sm:text-xl",
                    isPaid ? "text-green-700" : "text-primary"
                  )}
                >
                  {formatCurrency(comensalTotal.total, order.currency)}
                </span>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                {comensalTotal.items.map((item) => (
                  <div
                    key={`${comensalTotal.comensalId}-${item.itemId}`}
                    className="flex justify-between text-xs sm:text-sm"
                  >
                    <span
                      className={
                        isPaid ? "text-green-700" : "text-muted-foreground"
                      }
                    >
                      {item.itemName} x{item.quantity}
                    </span>
                    <span
                      className={cn(
                        "font-medium",
                        isPaid ? "text-green-700" : "text-foreground"
                      )}
                    >
                      {formatCurrency(item.totalPrice, order.currency)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
