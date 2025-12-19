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
        .reduce((sum, a) => sum + a.quantity, 0);

      return item.qty - assignedQty;
    },
    [assignments, order.items]
  );

  const addItemToPerson = useCallback(
    (itemId: string, personId: string) => {
      const available = getAvailableQuantity(itemId);
      if (available <= 0) return;

      setAssignments((prev) => {
        const existingAssignment = prev.find(
          (a) => a.itemId === itemId && a.personId === personId
        );

        if (existingAssignment) {
          return prev.map((a) =>
            a.itemId === itemId && a.personId === personId
              ? { ...a, quantity: a.quantity + 1 }
              : a
          );
        }

        return [...prev, { itemId, personId, quantity: 1 }];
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

        if (existingAssignment.quantity === 1) {
          return prev.filter(
            (a) => !(a.itemId === itemId && a.personId === personId)
          );
        }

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
  };
}
