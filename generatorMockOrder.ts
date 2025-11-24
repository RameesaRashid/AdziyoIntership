import type { Order } from "../Types/types";

export function generateRandomOrder(): Order {
  return {
    id: "ORD-" + Math.floor(Math.random() * 10000),
    customer: "Customer " + Math.floor(Math.random() * 100),
    product: "Product " + Math.floor(Math.random() * 50),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}
