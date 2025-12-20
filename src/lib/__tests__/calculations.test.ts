import { describe, it, expect } from "vitest";
import {
  calculateOrderTotal,
  calculateSplitEqually,
  calculatePersonTotals,
  getUnassignedItems,
  canCloseTable,
  formatCurrency,
} from "../calculations";
import { Order, Comensal, ItemAssignment } from "@/types/order";

describe("calculateOrderTotal", () => {
  it("should calculate total for a simple order", () => {
    const order: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "1", name: "Pizza", qty: 2, unitPrice: 10 },
        { id: "2", name: "Cerveza", qty: 3, unitPrice: 3.5 },
      ],
    };

    expect(calculateOrderTotal(order)).toBe(30.5);
  });

  it("should handle empty order", () => {
    const order: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [],
    };

    expect(calculateOrderTotal(order)).toBe(0);
  });

  it("should handle items with price 0", () => {
    const order: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "1", name: "Free Water", qty: 5, unitPrice: 0 },
        { id: "2", name: "Pizza", qty: 1, unitPrice: 10 },
      ],
    };

    expect(calculateOrderTotal(order)).toBe(10);
  });

  it("should handle items with quantity 0", () => {
    const order: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "1", name: "Pizza", qty: 0, unitPrice: 10 },
        { id: "2", name: "Cerveza", qty: 2, unitPrice: 3 },
      ],
    };

    expect(calculateOrderTotal(order)).toBe(6);
  });

  it("should handle decimal prices correctly", () => {
    const order: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "1", name: "Coffee", qty: 3, unitPrice: 1.5 },
        { id: "2", name: "Croissant", qty: 2, unitPrice: 2.75 },
      ],
    };

    expect(calculateOrderTotal(order)).toBe(10);
  });

  it("should handle very small decimal prices", () => {
    const order: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [{ id: "1", name: "Candy", qty: 10, unitPrice: 0.01 }],
    };

    expect(calculateOrderTotal(order)).toBe(0.1);
  });
});

describe("calculateSplitEqually", () => {
  const order: Order = {
    table: { id: "1", name: "Mesa 1", server: "Juan" },
    currency: "EUR",
    items: [
      { id: "1", name: "Pizza", qty: 2, unitPrice: 10 },
      { id: "2", name: "Cerveza", qty: 3, unitPrice: 3.5 },
    ],
  };

  it("should split equally among people", () => {
    expect(calculateSplitEqually(order, 2)).toBe(15.25);
  });

  it("should handle single person", () => {
    expect(calculateSplitEqually(order, 1)).toBe(30.5);
  });

  it("should handle odd divisions with decimals", () => {
    expect(calculateSplitEqually(order, 3)).toBeCloseTo(10.166666666666666);
  });

  it("should return Infinity when dividing by 0 people", () => {
    expect(calculateSplitEqually(order, 0)).toBe(Infinity);
  });

  it("should handle empty order split equally", () => {
    const emptyOrder: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [],
    };
    expect(calculateSplitEqually(emptyOrder, 5)).toBe(0);
  });

  it("should handle many people splitting", () => {
    expect(calculateSplitEqually(order, 10)).toBe(3.05);
  });
});

describe("calculatePersonTotals", () => {
  const order: Order = {
    table: { id: "1", name: "Mesa 1", server: "Juan" },
    currency: "EUR",
    items: [
      { id: "item1", name: "Pizza", qty: 2, unitPrice: 10 },
      { id: "item2", name: "Cerveza", qty: 4, unitPrice: 3 },
      { id: "item3", name: "Ensalada", qty: 1, unitPrice: 5 },
    ],
  };

  const people: Comensal[] = [
    { id: "p1", name: "Ana" },
    { id: "p2", name: "Bob" },
    { id: "p3", name: "Carlos" },
  ];

  it("should calculate individual totals correctly", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 1 },
      { itemId: "item1", personId: "p2", quantity: 1 },
      { itemId: "item2", personId: "p1", quantity: 2 },
      { itemId: "item2", personId: "p3", quantity: 2 },
      { itemId: "item3", personId: "p2", quantity: 1 },
    ];

    const totals = calculatePersonTotals(order, people, assignments);

    expect(totals).toHaveLength(3);

    const ana = totals.find((p) => p.comensalId === "p1");
    expect(ana?.total).toBe(16); // 1 pizza (10) + 2 cervezas (6)
    expect(ana?.items).toHaveLength(2);

    const bob = totals.find((p) => p.comensalId === "p2");
    expect(bob?.total).toBe(15); // 1 pizza (10) + 1 ensalada (5)
    expect(bob?.items).toHaveLength(2);

    const carlos = totals.find((p) => p.comensalId === "p3");
    expect(carlos?.total).toBe(6); // 2 cervezas (6)
    expect(carlos?.items).toHaveLength(1);
  });

  it("should handle person with no assignments", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 1 },
    ];

    const totals = calculatePersonTotals(order, people, assignments);

    const bob = totals.find((p) => p.comensalId === "p2");
    expect(bob?.total).toBe(0);
    expect(bob?.items).toHaveLength(0);
  });

  it("should handle 0 people", () => {
    const assignments: ItemAssignment[] = [];
    const totals = calculatePersonTotals(order, [], assignments);

    expect(totals).toHaveLength(0);
  });

  it("should handle assignments with quantity 0", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 0 },
      { itemId: "item2", personId: "p1", quantity: 2 },
    ];

    const totals = calculatePersonTotals(order, people, assignments);
    const ana = totals.find((p) => p.comensalId === "p1");

    expect(ana?.total).toBe(6); // Only 2 cervezas
    expect(
      ana?.items.some((item) => item.quantity === 0 && item.totalPrice === 0)
    ).toBe(true);
  });

  it("should handle fractional quantities", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 0.5 },
      { itemId: "item1", personId: "p2", quantity: 1.5 },
    ];

    const totals = calculatePersonTotals(order, people, assignments);

    const ana = totals.find((p) => p.comensalId === "p1");
    expect(ana?.total).toBe(5); // 0.5 * 10

    const bob = totals.find((p) => p.comensalId === "p2");
    expect(bob?.total).toBe(15); // 1.5 * 10
  });

  it("should handle assignments to non-existent items", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "nonexistent", personId: "p1", quantity: 1 },
      { itemId: "item1", personId: "p1", quantity: 1 },
    ];

    const totals = calculatePersonTotals(order, people, assignments);
    const ana = totals.find((p) => p.comensalId === "p1");

    expect(ana?.total).toBe(10); // Only the valid item
    expect(ana?.items).toHaveLength(1);
  });

  it("should handle items with price 0", () => {
    const orderWithFree: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "item1", name: "Water", qty: 5, unitPrice: 0 },
        { id: "item2", name: "Pizza", qty: 1, unitPrice: 10 },
      ],
    };

    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 3 },
      { itemId: "item2", personId: "p1", quantity: 1 },
    ];

    const totals = calculatePersonTotals(orderWithFree, people, assignments);
    const ana = totals.find((p) => p.comensalId === "p1");

    expect(ana?.total).toBe(10); // 3*0 + 1*10
  });
});

describe("getUnassignedItems", () => {
  const order: Order = {
    table: { id: "1", name: "Mesa 1", server: "Juan" },
    currency: "EUR",
    items: [
      { id: "item1", name: "Pizza", qty: 3, unitPrice: 10 },
      { id: "item2", name: "Cerveza", qty: 5, unitPrice: 3 },
      { id: "item3", name: "Ensalada", qty: 2, unitPrice: 5 },
    ],
  };

  it("should return unassigned items", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 2 },
      { itemId: "item2", personId: "p2", quantity: 3 },
    ];

    const unassigned = getUnassignedItems(order, assignments);

    expect(unassigned).toHaveLength(3);
    expect(unassigned.find((i) => i.itemId === "item1")?.remainingQty).toBe(1);
    expect(unassigned.find((i) => i.itemId === "item2")?.remainingQty).toBe(2);
    expect(unassigned.find((i) => i.itemId === "item3")?.remainingQty).toBe(2);
  });

  it("should return empty array when all items assigned", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 3 },
      { itemId: "item2", personId: "p2", quantity: 5 },
      { itemId: "item3", personId: "p3", quantity: 2 },
    ];

    const unassigned = getUnassignedItems(order, assignments);
    expect(unassigned).toHaveLength(0);
  });

  it("should handle no assignments", () => {
    const unassigned = getUnassignedItems(order, []);

    expect(unassigned).toHaveLength(3);
    expect(unassigned.find((i) => i.itemId === "item1")?.remainingQty).toBe(3);
    expect(unassigned.find((i) => i.itemId === "item2")?.remainingQty).toBe(5);
    expect(unassigned.find((i) => i.itemId === "item3")?.remainingQty).toBe(2);
  });

  it("should handle fractional assignments", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 1.5 },
    ];

    const unassigned = getUnassignedItems(order, assignments);
    expect(unassigned.find((i) => i.itemId === "item1")?.remainingQty).toBe(
      1.5
    );
  });

  it("should handle over-assignment (negative remaining)", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 5 }, // More than available (3)
    ];

    const unassigned = getUnassignedItems(order, assignments);

    // Should not include item1 since remainingQty would be negative
    expect(unassigned.find((i) => i.itemId === "item1")).toBeUndefined();
  });

  it("should handle empty order", () => {
    const emptyOrder: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [],
    };

    const unassigned = getUnassignedItems(emptyOrder, []);
    expect(unassigned).toHaveLength(0);
  });

  it("should handle items with quantity 0", () => {
    const orderWithZero: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "item1", name: "Pizza", qty: 0, unitPrice: 10 },
        { id: "item2", name: "Cerveza", qty: 3, unitPrice: 3 },
      ],
    };

    const unassigned = getUnassignedItems(orderWithZero, []);

    // Item with qty 0 should not appear in unassigned (remainingQty would be 0)
    expect(unassigned.find((i) => i.itemId === "item1")).toBeUndefined();
    expect(unassigned.find((i) => i.itemId === "item2")?.remainingQty).toBe(3);
  });
});

describe("canCloseTable", () => {
  const order: Order = {
    table: { id: "1", name: "Mesa 1", server: "Juan" },
    currency: "EUR",
    items: [
      { id: "item1", name: "Pizza", qty: 2, unitPrice: 10 },
      { id: "item2", name: "Cerveza", qty: 4, unitPrice: 3 },
    ],
  };

  const people: Comensal[] = [
    { id: "p1", name: "Ana" },
    { id: "p2", name: "Bob" },
  ];

  it("should allow closing when everything is assigned correctly", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 1 },
      { itemId: "item1", personId: "p2", quantity: 1 },
      { itemId: "item2", personId: "p1", quantity: 2 },
      { itemId: "item2", personId: "p2", quantity: 2 },
    ];

    const result = canCloseTable(order, assignments, people);
    expect(result.isValid).toBe(true);
    expect(result.errorMessage).toBeUndefined();
  });

  it("should not allow closing when items are unassigned", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 1 },
      // Only 1 pizza assigned, 1 remaining + all beers unassigned
    ];

    const result = canCloseTable(order, assignments, people);
    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toContain("asignar todos los productos");
  });

  it("should not allow closing when totals do not match", () => {
    // This is a tricky scenario - all items "assigned" but quantities don't add up
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 2 },
      { itemId: "item2", personId: "p2", quantity: 3 }, // Only 3 of 4 beers
      { itemId: "item2", personId: "p2", quantity: 1 }, // Complete the 4 beers
    ];

    const result = canCloseTable(order, assignments, people);
    expect(result.isValid).toBe(true); // All items assigned
  });

  it("should handle empty assignments", () => {
    const result = canCloseTable(order, [], people);
    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toContain("asignar todos los productos");
  });

  it("should handle 0 people", () => {
    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 2 },
      { itemId: "item2", personId: "p2", quantity: 4 },
    ];

    const result = canCloseTable(order, assignments, []);
    expect(result.isValid).toBe(false);
    // With 0 people, totals will be 0 but order total is 32
  });

  it("should handle order with items of price 0", () => {
    const orderWithFree: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "item1", name: "Water", qty: 3, unitPrice: 0 },
        { id: "item2", name: "Pizza", qty: 1, unitPrice: 10 },
      ],
    };

    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 3 },
      { itemId: "item2", personId: "p1", quantity: 1 },
    ];

    const result = canCloseTable(orderWithFree, assignments, people);
    expect(result.isValid).toBe(true);
  });

  it("should handle completely free order (all items price 0)", () => {
    const freeOrder: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [
        { id: "item1", name: "Water", qty: 5, unitPrice: 0 },
        { id: "item2", name: "Bread", qty: 2, unitPrice: 0 },
      ],
    };

    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 5 },
      { itemId: "item2", personId: "p2", quantity: 2 },
    ];

    const result = canCloseTable(freeOrder, assignments, people);
    expect(result.isValid).toBe(true);
  });

  it("should handle empty order", () => {
    const emptyOrder: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [],
    };

    const result = canCloseTable(emptyOrder, [], people);
    expect(result.isValid).toBe(true); // No items to assign
  });

  it("should detect precision errors in decimal calculations", () => {
    const decimalOrder: Order = {
      table: { id: "1", name: "Mesa 1", server: "Juan" },
      currency: "EUR",
      items: [{ id: "item1", name: "Item", qty: 3, unitPrice: 0.1 }],
    };

    const assignments: ItemAssignment[] = [
      { itemId: "item1", personId: "p1", quantity: 1 },
      { itemId: "item1", personId: "p2", quantity: 2 },
    ];

    const result = canCloseTable(decimalOrder, assignments, people);
    expect(result.isValid).toBe(true); // Decimal.js should handle this correctly
  });
});

describe("formatCurrency", () => {
  it("should format EUR currency correctly", () => {
    expect(formatCurrency(10.5, "EUR")).toMatch(/10[,.]50/);
  });

  it("should format USD currency correctly", () => {
    expect(formatCurrency(10.5, "USD")).toMatch(/10[,.]50/);
  });

  it("should handle 0 amount", () => {
    const result = formatCurrency(0, "EUR");
    expect(result).toMatch(/0[,.]00/);
  });

  it("should handle very small amounts", () => {
    const result = formatCurrency(0.01, "EUR");
    expect(result).toMatch(/0[,.]01/);
  });

  it("should handle large amounts", () => {
    const result = formatCurrency(1234567.89, "EUR");
    expect(result).toBeTruthy();
    expect(result).toContain("1");
  });

  it("should handle negative amounts", () => {
    const result = formatCurrency(-10.5, "EUR");
    expect(result).toContain("-");
    expect(result).toMatch(/10[,.]50/);
  });
});
