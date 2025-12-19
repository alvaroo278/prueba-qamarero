import { Order } from "@/types/order";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { calculateOrderTotal, formatCurrency } from "@/lib/calculations";
import { Users, Utensils } from "lucide-react";

interface TableOverviewProps {
  order: Order;
  onSplitClick: () => void;
}

export function TableOverview({ order, onSplitClick }: TableOverviewProps) {
  const total = calculateOrderTotal(order);

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6 sm:py-6 md:px-6 md:py-8">
        <div className="mb-6 flex justify-center sm:mb-8">
          <img
            src="/logo.svg"
            alt="Qamarero Logo"
            className="h-10 w-auto sm:h-12"
          />
        </div>
        <div className="mb-6">
          <div className="mb-2 flex items-center gap-2 text-muted-foreground">
            <Utensils className="h-4 w-4" />
            <span className="text-sm">{order.table.id}</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground md:text-3xl">
            {order.table.name}
          </h1>
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>Camarero/a: {order.table.server}</span>
          </div>
        </div>

        <Card className="mb-6 p-4 sm:p-5 md:p-6">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Cuenta de la mesa
          </h2>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between gap-4">
                <div className="flex-1">
                  <div className="font-medium text-foreground">{item.name}</div>
                  {item.notes && (
                    <div className="text-sm text-muted-foreground">
                      {item.notes}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 text-right">
                  <span className="text-sm text-muted-foreground">
                    x{item.qty}
                  </span>
                  <span className="min-w-[70px] font-medium text-foreground">
                    {formatCurrency(item.qty * item.unitPrice, order.currency)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-foreground sm:text-lg">Total</span>
            <span className="text-xl font-bold text-foreground sm:text-2xl">
              {formatCurrency(total, order.currency)}
            </span>
          </div>
        </Card>

        <Button
          size="lg"
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base sm:text-lg"
          onClick={onSplitClick}
        >
          Dividir cuenta
        </Button>
      </div>
    </div>
  );
}
