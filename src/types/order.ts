export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
  notes?: string;
}

export interface Table {
  id: string;
  name: string;
  server: string;
}

export interface Order {
  table: Table;
  currency: string;
  items: OrderItem[];
}

export interface Comensal {
  id: string;
  name: string;
}

export interface ItemAssignment {
  itemId: string;
  personId: string;
  quantity: number;
}

export type PaymentMethod = 'equal' | 'individual' | 'single';

export interface ComensalTotal {
  comensalId: string;
  comensalName: string;
  items: Array<{
    itemId: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
  total: number;
}
