import { Order, Person, ItemAssignment } from "@/types/order";
import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";
import { calculatePersonTotals, formatCurrency } from "@/lib/calculations";

interface IndividualSummaryProps {
  order: Order;
  people: Person[];
  assignments: ItemAssignment[];
}

export function IndividualSummary({
  order,
  people,
  assignments,
}: IndividualSummaryProps) {
  const personTotals = calculatePersonTotals(order, people, assignments);

  return (
    <div className="space-y-3 sm:space-y-4">
      {personTotals.map((personTotal) => (
        <Card key={personTotal.personId} className="p-3 sm:p-4 md:p-6">
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Users className="h-4 w-4 text-muted-foreground sm:h-5 sm:w-5" />
              <h3 className="text-sm font-semibold text-foreground sm:text-base">
                {personTotal.personName}
              </h3>
            </div>
            <span className="text-lg font-bold text-primary sm:text-xl">
              {formatCurrency(personTotal.total, order.currency)}
            </span>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            {personTotal.items.map((item) => (
              <div
                key={`${personTotal.personId}-${item.itemId}`}
                className="flex justify-between text-xs sm:text-sm"
              >
                <span className="text-muted-foreground">
                  {item.itemName} x{item.quantity}
                </span>
                <span className="font-medium text-foreground">
                  {formatCurrency(item.totalPrice, order.currency)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
