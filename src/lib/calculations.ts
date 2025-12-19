import { Order, ItemAssignment, PersonTotal, Person } from "@/types/order";
import Decimal from "decimal.js";

export function calculateOrderTotal(order: Order): number {
  const total = order.items.reduce((sum, item) => {
    const itemTotal = new Decimal(item.qty).times(item.unitPrice);
    return sum.plus(itemTotal);
  }, new Decimal(0));
  return total.toNumber();
}

export function calculateSplitEqually(
  order: Order,
  numberOfPeople: number
): number {
  const total = new Decimal(calculateOrderTotal(order));
  return total.dividedBy(numberOfPeople).toNumber();
}

export function calculatePersonTotals(
  order: Order,
  people: Person[],
  assignments: ItemAssignment[]
): PersonTotal[] {
  return people.map((person) => {
    const personAssignments = assignments.filter(
      (a) => a.personId === person.id
    );

    const items = personAssignments
      .map((assignment) => {
        const item = order.items.find((i) => i.id === assignment.itemId);
        if (!item) {
          return null;
        }

        const totalPrice = new Decimal(assignment.quantity)
          .times(item.unitPrice)
          .toNumber();

        return {
          itemId: item.id,
          itemName: item.name,
          quantity: assignment.quantity,
          unitPrice: item.unitPrice,
          totalPrice,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const total = items
      .reduce((sum, item) => {
        return sum.plus(item.totalPrice);
      }, new Decimal(0))
      .toNumber();

    return {
      personId: person.id,
      personName: person.name,
      items,
      total,
    };
  });
}

export function getUnassignedItems(
  order: Order,
  assignments: ItemAssignment[]
): Array<{
  itemId: string;
  itemName: string;
  remainingQty: number;
}> {
  return order.items
    .map((item) => {
      const assignedQty = assignments
        .filter((a) => a.itemId === item.id)
        .reduce((sum, a) => sum + a.quantity, 0);

      const remainingQty = item.qty - assignedQty;

      return {
        itemId: item.id,
        itemName: item.name,
        remainingQty,
      };
    })
    .filter((item) => item.remainingQty > 0);
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Valida si se puede cerrar la mesa verificando que todos los items estén asignados
 * y que la suma de los totales de cada persona coincida con el total de la cuenta.
 *
 * @param order - La orden completa
 * @param assignments - Las asignaciones de items a personas
 * @param people - Lista de personas
 * @returns Objeto con isValid (boolean) y un mensaje de error si no es válido
 */
export function canCloseTable(
  order: Order,
  assignments: ItemAssignment[],
  people: Person[]
): { isValid: boolean; errorMessage?: string } {
  // Verificar que todo esté asignado (validación principal)
  const unassignedItems = getUnassignedItems(order, assignments);

  if (unassignedItems.length > 0) {
    return {
      isValid: false,
      errorMessage: "Debes asignar todos los productos antes de cerrar la mesa",
    };
  }

  // Validación secundaria: verificar que la suma coincida
  const personTotals = calculatePersonTotals(order, people, assignments);
  const sumOfPersonTotals = personTotals.reduce(
    (sum, person) => sum.plus(person.total),
    new Decimal(0)
  );
  const orderTotal = new Decimal(calculateOrderTotal(order));

  // Con Decimal.js, podemos hacer comparación directa sin tolerancia
  // ya que maneja la precisión correctamente
  if (!sumOfPersonTotals.equals(orderTotal)) {
    return {
      isValid: false,
      errorMessage: `La suma de los totales (${formatCurrency(
        sumOfPersonTotals.toNumber(),
        order.currency
      )}) no coincide con el total de la cuenta (${formatCurrency(
        orderTotal.toNumber(),
        order.currency
      )})`,
    };
  }

  return { isValid: true };
}
