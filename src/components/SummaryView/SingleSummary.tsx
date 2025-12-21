import { Order } from "@/types/order";
import { Card } from "@/components/ui/card";
import { calculateOrderTotal, formatCurrency } from "@/lib/calculations";

interface SingleSummaryProps {
  order: Order;
}

export function SingleSummary({ order }: SingleSummaryProps) {
  const orderTotal = calculateOrderTotal(order);

  return (
    <Card className="p-4 sm:p-6">
      <div className="text-center">
        <div className="mb-2 text-xs text-muted-foreground sm:text-sm">
          Total a pagar
        </div>
        <div className="mb-3 flex items-center justify-center">
          <div className="text-2xl font-bold text-primary sm:text-3xl">
            {formatCurrency(orderTotal, order.currency)}
          </div>
        </div>
        <div className="text-xs text-muted-foreground sm:text-sm">
          Un comensal paga toda la cuenta
        </div>
      </div>
    </Card>
  );
}
