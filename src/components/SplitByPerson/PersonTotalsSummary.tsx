import { Comensal } from '@/types/order';
import { Users } from 'lucide-react';
import { formatCurrency } from '@/lib/calculations';

interface PersonTotalsSummaryProps {
  people: Comensal[];
  currency: string;
  getPersonTotal: (personId: string) => number;
}

export function PersonTotalsSummary({
  people,
  currency,
  getPersonTotal,
}: PersonTotalsSummaryProps) {
  return (
    <div className="mb-3 flex flex-wrap gap-2 sm:mb-4 sm:gap-4">
      {people.map((person) => {
        const total = getPersonTotal(person.id);
        return (
          <div
            key={person.id}
            className="flex items-center gap-1.5 text-xs sm:gap-2 sm:text-sm"
          >
            <Users className="h-3.5 w-3.5 text-muted-foreground sm:h-4 sm:w-4" />
            <span className="text-muted-foreground">{person.name}:</span>
            <span className="font-semibold text-foreground">
              {formatCurrency(total, currency)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

