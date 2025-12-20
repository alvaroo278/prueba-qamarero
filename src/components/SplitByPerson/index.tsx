import { useEffect, useRef } from "react";
import { Order, Comensal, ItemAssignment } from "@/types/order";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getUnassignedItems } from "@/lib/calculations";
import { usePeopleManagement } from "@/hooks/usePeopleManagement";
import { useItemAssignments } from "@/hooks/useItemAssignments";
import { useFooterHeight } from "@/hooks/useFooterHeight";
import { PersonSelector } from "./PersonSelector";
import { UnassignedItemsAlert } from "./UnassignedItemsAlert";
import { ItemAssignmentCard } from "./ItemAssignmentCard";
import { PersonTotalsSummary } from "./PersonTotalsSummary";

interface SplitByPersonProps {
  order: Order;
  onBack: () => void;
  onContinue: (people: Comensal[], assignments: ItemAssignment[]) => void;
  initialPeople?: Comensal[];
  initialAssignments?: ItemAssignment[];
  onStateChange?: (people: Comensal[], assignments: ItemAssignment[]) => void;
}

export function SplitByPerson({
  order,
  onBack,
  onContinue,
  initialPeople: propInitialPeople,
  initialAssignments,
  onStateChange,
}: SplitByPersonProps) {
  const defaultPeople: Comensal[] = [
    { id: "1", name: "Comensal 1" },
    { id: "2", name: "Comensal 2" },
  ];

  // Asegurar que siempre haya al menos 2 comensales por defecto
  const initialPeople =
    propInitialPeople && propInitialPeople.length >= 2
      ? propInitialPeople
      : defaultPeople;

  const {
    people,
    selectedPersonId,
    setSelectedPersonId,
    addPerson,
    removePerson,
  } = usePeopleManagement(initialPeople);

  const {
    assignments,
    getAssignedQuantity,
    getAvailableQuantity,
    addItemToPerson,
    removeItemFromPerson,
    removePersonAssignments,
    resetItemAssignments,
    resetAllAssignments,
    removeSpecificAssignment,
    getPersonTotal,
    shareItemAmongPeople,
  } = useItemAssignments(order, initialAssignments);

  const [footerRef, footerHeight] = useFooterHeight();

  const unassignedItems = getUnassignedItems(order, assignments);

  // Guardar cambios en tiempo real en localStorage
  const prevStateRef = useRef<string>("");
  useEffect(() => {
    if (!onStateChange) return;

    const currentState = JSON.stringify({ people, assignments });
    // Solo actualizar si el estado realmente cambió
    if (currentState !== prevStateRef.current) {
      prevStateRef.current = currentState;
      onStateChange(people, assignments);
    }
  }, [people, assignments, onStateChange]);

  const handleRemovePerson = (personId: string) => {
    removePerson(personId);
    removePersonAssignments(personId);
  };

  const handleContinue = () => {
    onContinue(people, assignments);
  };

  return (
    <div className="min-h-screen bg-white">
      <div
        className="mx-auto max-w-4xl px-4 py-4 sm:px-5 sm:py-5 md:px-6 md:py-8"
        style={{ paddingBottom: `${footerHeight + 16}px` }}
      >
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground sm:mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        <h1 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
          Asignar productos
        </h1>
        <p className="mb-4 text-sm text-muted-foreground sm:mb-6 sm:text-base">
          Selecciona un comensal y asigna los productos que ha consumido
        </p>

        <PersonSelector
          people={people}
          selectedPersonId={selectedPersonId}
          onPersonSelect={setSelectedPersonId}
          onAddPerson={addPerson}
          onRemovePerson={handleRemovePerson}
          hasAssignments={assignments.length > 0}
          onResetAll={() => {
            if (confirm("¿Seguro que quieres borrar todas las asignaciones?")) {
              resetAllAssignments();
            }
          }}
        />

        <UnassignedItemsAlert count={unassignedItems.length} />

        <div className="space-y-2 sm:space-y-3">
          {order.items.map((item) => {
            const assignedQty = getAssignedQuantity(item.id, selectedPersonId);
            const availableQty = getAvailableQuantity(item.id);

            return (
              <ItemAssignmentCard
                key={item.id}
                item={item}
                currency={order.currency}
                assignedQty={assignedQty}
                availableQty={availableQty}
                onAdd={() => addItemToPerson(item.id, selectedPersonId)}
                onRemove={() => removeItemFromPerson(item.id, selectedPersonId)}
                assignments={assignments}
                people={people}
                onResetItem={() => resetItemAssignments(item.id)}
                onRemoveAssignment={(personId) =>
                  removeSpecificAssignment(item.id, personId)
                }
                onShareItem={shareItemAmongPeople}
              />
            );
          })}
        </div>
      </div>

      <div
        ref={footerRef}
        className="fixed bottom-0 left-0 right-0 border-t bg-white p-3 shadow-lg sm:p-4"
      >
        <div className="mx-auto max-w-4xl">
          <PersonTotalsSummary
            people={people}
            currency={order.currency}
            getPersonTotal={getPersonTotal}
          />

          <Button
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base"
            onClick={handleContinue}
          >
            Ver resumen
          </Button>
        </div>
      </div>
    </div>
  );
}
