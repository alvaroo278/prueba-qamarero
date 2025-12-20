import { useState, useEffect, useRef } from 'react';
import { Order } from '@/types/order';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Plus, Minus, Users } from 'lucide-react';
import { calculateOrderTotal, calculateSplitEqually, formatCurrency } from '@/lib/calculations';

interface SplitEquallyProps {
  order: Order;
  onBack: () => void;
  onContinue: (numberOfPeople: number) => void;
  initialNumberOfPeople?: number;
  onStateChange?: (numberOfPeople: number) => void;
}

export function SplitEqually({
  order,
  onBack,
  onContinue,
  initialNumberOfPeople,
  onStateChange,
}: SplitEquallyProps) {
  const [numberOfPeople, setNumberOfPeople] = useState(
    initialNumberOfPeople && initialNumberOfPeople > 0 ? initialNumberOfPeople : 2
  );
  const orderTotal = calculateOrderTotal(order);
  const perPerson = calculateSplitEqually(order, numberOfPeople);

  // Restaurar numberOfPeople cuando cambie initialNumberOfPeople
  useEffect(() => {
    if (initialNumberOfPeople && initialNumberOfPeople > 0) {
      setNumberOfPeople(initialNumberOfPeople);
    }
  }, [initialNumberOfPeople]);

  // Guardar cambios en tiempo real en localStorage
  const prevNumberOfPeopleRef = useRef<number>(numberOfPeople);
  useEffect(() => {
    if (!onStateChange) return;

    // Solo actualizar si el valor realmente cambió
    if (numberOfPeople !== prevNumberOfPeopleRef.current) {
      prevNumberOfPeopleRef.current = numberOfPeople;
      onStateChange(numberOfPeople);
    }
  }, [numberOfPeople, onStateChange]);

  const increment = () => setNumberOfPeople((prev) => Math.min(prev + 1, 20));
  const decrement = () => setNumberOfPeople((prev) => Math.max(prev - 1, 1));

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
          Dividir por igual
        </h1>
        <p className="mb-6 text-sm text-muted-foreground sm:mb-8 sm:text-base">
          Indica el número de comensales y divide el total equitativamente
        </p>

        <Card className="mb-6 p-4 sm:p-6">
          <div className="mb-4 text-center sm:mb-6">
            <div className="mb-2 text-xs text-muted-foreground sm:text-sm">Total de la cuenta</div>
            <div className="text-xl font-bold text-foreground sm:text-2xl">
              {formatCurrency(orderTotal, order.currency)}
            </div>
          </div>

          <div className="mb-6 flex items-center justify-center gap-4 sm:mb-8 sm:gap-6">
            <Button
              variant="outline"
              size="lg"
              className="h-12 w-12 rounded-full p-0 sm:h-14 sm:w-14"
              onClick={decrement}
              disabled={numberOfPeople <= 1}
            >
              <Minus className="h-5 w-5 sm:h-6 sm:w-6" />
            </Button>

            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <Users className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                <span className="text-4xl font-bold text-foreground sm:text-5xl">{numberOfPeople}</span>
              </div>
              <div className="mt-1.5 text-xs text-muted-foreground sm:mt-2 sm:text-sm">
                {numberOfPeople === 1 ? 'comensal' : 'comensales'}
              </div>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="h-12 w-12 rounded-full p-0 sm:h-14 sm:w-14"
              onClick={increment}
              disabled={numberOfPeople >= 20}
            >
              <Plus className="h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
          </div>

          <div className="rounded-lg bg-secondary p-4 text-center sm:p-6">
            <div className="mb-2 text-xs text-muted-foreground sm:text-sm">Paga cada comensal</div>
            <div className="text-2xl font-bold text-primary sm:text-3xl">
              {formatCurrency(perPerson, order.currency)}
            </div>
          </div>
        </Card>

        <Button
          size="lg"
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base"
          onClick={() => onContinue(numberOfPeople)}
        >
          Ver resumen
        </Button>
      </div>
    </div>
  );
}
