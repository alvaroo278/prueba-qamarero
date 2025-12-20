import { PaymentMethod } from '@/types/order';
import { ArrowLeft, Users, UserCircle, CreditCard } from 'lucide-react';
import { PaymentMethodCard } from './PaymentMethodCard';

interface PaymentMethodSelectorProps {
  onMethodSelect: (method: PaymentMethod) => void;
  onBack: () => void;
}

const PAYMENT_METHODS = [
  {
    method: 'individual' as PaymentMethod,
    icon: UserCircle,
    title: 'Cada comensal paga lo suyo',
    description: 'Asigna los ítems a cada comensal y calcula el total individual',
  },
  {
    method: 'equal' as PaymentMethod,
    icon: Users,
    title: 'Dividir todo por igual',
    description: 'Divide el total de la cuenta entre todos los comensales',
  },
  {
    method: 'single' as PaymentMethod,
    icon: CreditCard,
    title: 'Un comensal paga todo',
    description: 'Un solo comensal se hace cargo de toda la cuenta',
  },
];

export function PaymentMethodSelector({
  onMethodSelect,
  onBack,
}: PaymentMethodSelectorProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-2xl px-4 py-4 sm:px-5 sm:py-5 md:px-6 md:py-8">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground sm:mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        <h1 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
          ¿Cómo quieres dividir la cuenta?
        </h1>
        <p className="mb-6 text-sm text-muted-foreground sm:mb-8 sm:text-base">
          Selecciona el método que mejor se adapte a tu situación
        </p>

        <div className="space-y-3 sm:space-y-4">
          {PAYMENT_METHODS.map(({ method, icon, title, description }) => (
            <PaymentMethodCard
              key={method}
              icon={icon}
              title={title}
              description={description}
              onClick={() => onMethodSelect(method)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

