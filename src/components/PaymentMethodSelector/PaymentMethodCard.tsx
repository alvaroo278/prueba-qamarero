import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface PaymentMethodCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
}

export function PaymentMethodCard({
  icon: Icon,
  title,
  description,
  onClick,
}: PaymentMethodCardProps) {
  return (
    <Card
      className="cursor-pointer border-2 p-4 transition-all hover:border-primary hover:shadow-md sm:p-6"
      onClick={onClick}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary sm:h-12 sm:w-12">
          <Icon className="h-5 w-5 text-foreground sm:h-6 sm:w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="mb-1 text-base font-semibold text-foreground sm:text-lg">
            {title}
          </h3>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}

