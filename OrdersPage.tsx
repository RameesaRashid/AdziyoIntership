import React, { useEffect, useReducer, useState, useMemo } from "react";
import FiltersBar from "../Components/FiltersBar";
import SearchInput from "../Components/SearchInput";
import OrderList from "../Components/OrderList";
import type { Order, OrderStatus } from "../Types/types";
import { generateRandomOrder } from "../utils/generatorMockOrder";

type Event =
  | { type: "new_order"; order: Order }
  | { type: "update_status"; id: string; status: OrderStatus }
  | { type: "cancel_order"; id: string };

const initialOrders: Order[] = [];

function ordersReducer(state: Order[], action: Event): Order[] {
  switch (action.type) {
    case "new_order":
      return [action.order, ...state];
    case "update_status":
      return state.map((order) =>
        order.id === action.id ? { ...order, status: action.status } : order
      );
    case "cancel_order":
      return state.filter((order) => order.id !== action.id);
    default:
      return state;
  }
}

const OrdersPage: React.FC = () => {
  const [orders, dispatch] = useReducer(ordersReducer, initialOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [liveMessage, setLiveMessage] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const randomEvent = Math.random();
      if (randomEvent < 0.5) {
        const newOrder = generateRandomOrder();
        dispatch({ type: "new_order", order: newOrder });
        setLiveMessage(`New order received: ${newOrder.id}`);
      } else if (orders.length > 0) {
        const randomOrder = orders[Math.floor(Math.random() * orders.length)];
        const statuses: OrderStatus[] = ["pending", "in_transit", "delivered"];
        const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
        dispatch({
          type: "update_status",
          id: randomOrder.id,
          status: newStatus,
        });
        setLiveMessage(`Status updated for ${randomOrder.id} to ${newStatus}`);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter(
      (o) =>
        (statusFilter === "all" || o.status === statusFilter) &&
        o.customer.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [orders, statusFilter, searchTerm]);

  return (
    <div className="p-6 space-y-4">
      <div aria-live="polite" className="sr-only">
        {liveMessage}
      </div>
      <h1 className="text-xl font-bold">Live Orders Dashboard</h1>
      <div className="flex gap-4">
        <SearchInput value={searchTerm} onChange={setSearchTerm} />
        <FiltersBar value={statusFilter} onChange={setStatusFilter} />
      </div>
      <OrderList orders={filteredOrders} />
    </div>
  );
};

export default OrdersPage;
