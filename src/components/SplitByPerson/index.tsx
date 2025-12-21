import { useEffect, useRef, useState } from "react";
import { Order, Comensal, ItemAssignment } from "@/types/order";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { getUnassignedItems } from "@/lib/calculations";
import { usePeopleManagement } from "@/hooks/usePeopleManagement";
import { useItemAssignments } from "@/hooks/useItemAssignments";
import { useFooterHeight } from "@/hooks/useFooterHeight";
import { PersonSelector } from "./PersonSelector";
import { UnassignedItemsAlert } from "./UnassignedItemsAlert";
import { ItemAssignmentCard } from "./ItemAssignmentCard";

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
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);

    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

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

  if (isDesktop) {
    // Layout para escritorio con sidebar lateral fijo
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex">
          {/* Sidebar fijo para comensales */}
          <aside className="fixed left-0 top-0 h-screen w-72 border-r bg-white shadow-sm overflow-y-auto">
            <div className="p-6">
              <button
                onClick={onBack}
                className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver
              </button>

              <div className="mb-6">
                <h1 className="text-xl font-bold text-foreground mb-2">
                  Asignar productos
                </h1>
                <p className="text-sm text-muted-foreground">
                  Selecciona un comensal y asigna productos
                </p>
              </div>

              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                  Comensales
                </h3>
                {assignments.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs text-primary hover:text-primary hover:bg-orange-50 px-2 rounded-md transition-colors"
                    onClick={resetAllAssignments}
                  >
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Resetear todo
                  </Button>
                )}
              </div>

              <PersonSelector
                people={people}
                selectedPersonId={selectedPersonId}
                onPersonSelect={setSelectedPersonId}
                onAddPerson={addPerson}
                onRemovePerson={handleRemovePerson}
                isDesktop={true}
              />
            </div>
          </aside>

          {/* Contenido principal */}
          <main className="flex-1 ml-72">
            <div
              className="max-w-4xl mx-auto px-6 py-8"
              style={{ paddingBottom: `${footerHeight + 16}px` }}
            >
              <UnassignedItemsAlert count={unassignedItems.length} />

              <div className="space-y-3">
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
              className="fixed bottom-0 right-0 border-t bg-white shadow-lg"
              style={{ left: '288px' }}
            >
              <div className="max-w-4xl mx-auto p-4">
                <Button
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={handleContinue}
                >
                  Ver resumen
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Layout para móvil/tablet
  return (
    <div className="fixed inset-0 flex flex-col bg-white">
      {/* Área scrolleable - TODO es scrolleable */}
      <div 
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{ 
          paddingBottom: `${footerHeight}px`,
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {/* Header scrolleable - se oculta al hacer scroll */}
        <div className="bg-white px-4 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
          <button
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground sm:mb-5"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>

          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1">
              <h1 className="text-xl font-semibold text-foreground sm:text-2xl">
                Asignar productos
              </h1>
            </div>
            {assignments.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-primary hover:text-primary hover:bg-orange-50 px-2 rounded-md transition-colors flex-shrink-0"
                onClick={resetAllAssignments}
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                <span className="hidden sm:inline">Resetear todo</span>
                <span className="sm:hidden">Resetear</span>
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground sm:text-base">
            Selecciona un comensal y asigna los productos que ha consumido
          </p>
        </div>

        {/* Barra de comensales - Se queda fija cuando llega arriba */}
        <PersonSelector
          people={people}
          selectedPersonId={selectedPersonId}
          onPersonSelect={setSelectedPersonId}
          onAddPerson={addPerson}
          onRemovePerson={handleRemovePerson}
          isDesktop={false}
        />

        <div className="px-4 sm:px-5 pt-4">
          <UnassignedItemsAlert count={unassignedItems.length} />

          <div className="space-y-2 sm:space-y-3 pb-4">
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
      </div>

      {/* Footer fijo */}
      <div
        ref={footerRef}
        className="flex-shrink-0 border-t bg-white p-3 shadow-lg sm:p-4"
      >
        <div className="mx-auto max-w-4xl">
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
