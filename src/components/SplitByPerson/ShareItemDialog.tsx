import { useState, useEffect } from 'react';
import { OrderItem, Comensal } from '@/types/order';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, AlertCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/calculations';

interface ShareItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: OrderItem;
  people: Comensal[];
  availableQty: number;
  onShare: (personIds: string[], quantityPerPerson: number) => void;
}

export function ShareItemDialog({
  open,
  onOpenChange,
  item,
  people,
  availableQty,
  onShare,
}: ShareItemDialogProps) {
  const [selectedPeople, setSelectedPeople] = useState<Set<string>>(new Set());
  const [quantityToShare, setQuantityToShare] = useState(1);

  // Resetear selección cuando se abre el diálogo
  useEffect(() => {
    if (open) {
      // Seleccionar todos los comensales por defecto
      setSelectedPeople(new Set(people.map(p => p.id)));
      // Usar la cantidad disponible, o el total del item si todo está disponible
      const initialQty = availableQty > 0 ? availableQty : item.qty;
      setQuantityToShare(initialQty);
    }
  }, [open, people, availableQty, item.qty]);

  const togglePerson = (personId: string) => {
    const newSelected = new Set(selectedPeople);
    if (newSelected.has(personId)) {
      newSelected.delete(personId);
    } else {
      newSelected.add(personId);
    }
    setSelectedPeople(newSelected);
  };

  const handleShare = () => {
    if (selectedPeople.size === 0) return;
    
    const qty = quantityToShare / selectedPeople.size;
    if (qty <= 0) return;

    onShare(Array.from(selectedPeople), qty);
  };

  const canShare = selectedPeople.size > 0 && quantityToShare > 0;
  const quantityPerPerson = selectedPeople.size > 0 
    ? quantityToShare / selectedPeople.size 
    : 0;
  const isExactDivision = Number.isInteger(quantityPerPerson);
  const totalAssigned = quantityPerPerson * selectedPeople.size;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Compartir item
          </DialogTitle>
          <DialogDescription>
            Selecciona los comensales que compartirán <strong>{item.name}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Cantidad a compartir */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Cantidad a compartir
            </label>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantityToShare(Math.max(1, quantityToShare - 1))}
                disabled={quantityToShare <= 1}
                className="h-9 w-9 p-0"
              >
                -
              </Button>
              <span className="text-lg font-semibold min-w-[3rem] text-center">
                {Number.isInteger(quantityToShare) ? quantityToShare : quantityToShare.toFixed(2)}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantityToShare(Math.min(availableQty, quantityToShare + 1))}
                disabled={quantityToShare >= availableQty}
                className="h-9 w-9 p-0"
              >
                +
              </Button>
              <span className="text-sm text-muted-foreground">
                de {Number.isInteger(availableQty) ? availableQty : availableQty.toFixed(2)} disponibles
              </span>
            </div>
          </div>

          {/* Selección de comensales */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Comensales ({selectedPeople.size} seleccionados)
            </label>
            <div className="flex flex-wrap gap-2">
              {people.map((person) => (
                <Badge
                  key={person.id}
                  variant={selectedPeople.has(person.id) ? 'default' : 'secondary'}
                  className={`cursor-pointer px-3 py-2 text-sm ${
                    selectedPeople.has(person.id)
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                  onClick={() => togglePerson(person.id)}
                >
                  {person.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Resumen de la división */}
          {canShare && (
            <div className="bg-secondary rounded-lg p-3 space-y-2">
              <div className="text-sm font-medium text-foreground">
                Resumen de división:
              </div>
              <div className="text-sm text-foreground">
                • Cada comensal recibirá: <strong>
                  {isExactDivision 
                    ? `${quantityPerPerson} unidad(es)`
                    : `${quantityPerPerson.toFixed(2)} unidades (${(quantityPerPerson * 100 / quantityToShare).toFixed(0)}% del total)`
                  }
                </strong>
              </div>
              <div className="text-sm text-foreground">
                • Costo por comensal: <strong>{formatCurrency(item.unitPrice * quantityPerPerson, 'EUR')}</strong>
              </div>
              {!isExactDivision && (
                <div className="flex items-start gap-2 text-sm text-white bg-orange-500 p-2 rounded mt-2">
                  <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Se dividirá en partes iguales (fracciones) para compartir el costo
                  </span>
                </div>
              )}
            </div>
          )}

          {selectedPeople.size === 0 && (
            <div className="text-sm text-muted-foreground text-center py-2">
              Selecciona al menos un comensal
            </div>
          )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleShare}
            disabled={!canShare || quantityPerPerson <= 0 || totalAssigned > availableQty}
            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Compartir entre {selectedPeople.size} comensal(es)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

