export type OrderStatus = "pending" | "in_transit" | "delivered" | "cancelled";

export interface Order {
  id: string;
  customer: string;
  product: string;
  status: OrderStatus;
  createdAt: string;
}
