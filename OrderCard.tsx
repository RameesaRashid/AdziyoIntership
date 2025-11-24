import React from "react";
import type { Order } from "../Types/types";
import StatusBadge from "./StatusBadge";

interface Props {
  order: Order;
}

const OrderCard: React.FC<Props> = React.memo(({ order }) => (
  <div className="p-4 m-2 border rounded shadow bg-white transition transform opacity-0 translate-y-4 animate-fadeIn">
    <div className="flex justify-between items-center">
      <div>
        <div className="font-bold">{order.customer}</div>
        <div className="text-sm">{order.product}</div>
      </div>
      <StatusBadge status={order.status} />
    </div>
    <div className="text-xs text-gray-400 mt-2">
      {order.id} | {new Date(order.createdAt).toLocaleTimeString()}
    </div>
  </div>
));

export default OrderCard;
