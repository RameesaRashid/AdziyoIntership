import React from "react";
import type { Order } from "../Types/types";
import OrderCard from "./OrderCard";

interface Props {
  orders: Order[];
}

const OrderList: React.FC<Props> = ({ orders }) => {
  return (
    <div className="h-[600px] overflow-y-auto space-y-2">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};

export default React.memo(OrderList);
