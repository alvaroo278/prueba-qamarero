import { useState, useCallback, useEffect, useRef } from "react";
import { Order, ItemAssignment } from "@/types/order";
import Decimal from "decimal.js";

export function useItemAssignments(
  order: Order,
  initialAssignments?: ItemAssignment[]
) {
  const [assignments, setAssignments] = useState<ItemAssignment[]>(
    initialAssignments || []
  );
  const prevInitialAssignmentsRef = useRef<string>(
    JSON.stringify(initialAssignments || [])
  );

  // Restaurar asignaciones cuando cambien las iniciales
  useEffect(() => {
    const currentInitial = JSON.stringify(initialAssignments || []);
    if (currentInitial !== prevInitialAssignmentsRef.current) {
      prevInitialAssignmentsRef.current = currentInitial;
      setAssignments(initialAssignments || []);
    }
  }, [initialAssignments]);

  const getAssignedQuantity = useCallback(
    (itemId: string, personId: string) => {
      const assignment = assignments.find(
        (a) => a.itemId === itemId && a.personId === personId
      );
      return assignment?.quantity || 0;
    },
    [assignments]
  );

  const getAvailableQuantity = useCallback(
    (itemId: string) => {
      const item = order.items.find((i) => i.id === itemId);
      if (!item) return 0;

      const assignedQty = assignments
        .filter((a) => a.itemId === itemId)
        .reduce((sum, a) => {
          return new Decimal(sum).plus(a.quantity).toNumber();
        }, 0);

      return new Decimal(item.qty).minus(assignedQty).toNumber();
    },
    [assignments, order.items]
  );

  const addItemToPerson = useCallback(
    (itemId: string, personId: string) => {
      const available = getAvailableQuantity(itemId);
      if (available <= 0) return;

      // Si hay menos de 1 disponible, sumar solo lo disponible, sino sumar 1
      const quantityToAdd = Math.min(1, available);

      setAssignments((prev) => {
        const existingAssignment = prev.find(
          (a) => a.itemId === itemId && a.personId === personId
        );

        if (existingAssignment) {
          return prev.map((a) =>
            a.itemId === itemId && a.personId === personId
              ? { ...a, quantity: a.quantity + quantityToAdd }
              : a
          );
        }

        return [...prev, { itemId, personId, quantity: quantityToAdd }];
      });
    },
    [getAvailableQuantity]
  );

  const removeItemFromPerson = useCallback(
    (itemId: string, personId: string) => {
      setAssignments((prev) => {
        const existingAssignment = prev.find(
          (a) => a.itemId === itemId && a.personId === personId
        );

        if (!existingAssignment) return prev;

        // Si la cantidad es fraccionaria (compartida) o es 1, eliminar la asignación completa
        if (existingAssignment.quantity <= 1) {
          return prev.filter(
            (a) => !(a.itemId === itemId && a.personId === personId)
          );
        }

        // Si es mayor a 1, restar 1 unidad
        return prev.map((a) =>
          a.itemId === itemId && a.personId === personId
            ? { ...a, quantity: a.quantity - 1 }
            : a
        );
      });
    },
    []
  );

  const removePersonAssignments = useCallback((personId: string) => {
    setAssignments((prev) => prev.filter((a) => a.personId !== personId));
  }, []);

  const resetItemAssignments = useCallback((itemId: string) => {
    setAssignments((prev) => prev.filter((a) => a.itemId !== itemId));
  }, []);

  const resetAllAssignments = useCallback(() => {
    setAssignments([]);
  }, []);

  const removeSpecificAssignment = useCallback(
    (itemId: string, personId: string) => {
      setAssignments((prev) =>
        prev.filter((a) => !(a.itemId === itemId && a.personId === personId))
      );
    },
    []
  );

  const getPersonTotal = useCallback(
    (personId: string) => {
      return assignments
        .filter((a) => a.personId === personId)
        .reduce((sum, assignment) => {
          const item = order.items.find((i) => i.id === assignment.itemId);
          if (!item) return sum;
          const itemTotal = new Decimal(item.unitPrice).times(
            assignment.quantity
          );
          return sum.plus(itemTotal);
        }, new Decimal(0))
        .toNumber();
    },
    [assignments, order.items]
  );

  const shareItemAmongPeople = useCallback(
    (itemId: string, personIds: string[], quantityPerPerson: number) => {
      const available = getAvailableQuantity(itemId);
      const totalNeeded = personIds.length * quantityPerPerson;

      // Usar Decimal para comparación precisa con decimales
      if (
        new Decimal(totalNeeded).greaterThan(new Decimal(available).plus(0.001))
      ) {
        return;
      }

      setAssignments((prev) => {
        // Crear nuevas asignaciones para los comensales seleccionados
        const newAssignments = personIds.map((personId) => ({
          itemId,
          personId,
          quantity: quantityPerPerson,
        }));

        // Filtrar asignaciones existentes del mismo item
        const filtered = prev.filter((a) => a.itemId !== itemId);

        // Combinar con las nuevas asignaciones
        return [...filtered, ...newAssignments];
      });
    },
    [getAvailableQuantity]
  );

  return {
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
  };
}
