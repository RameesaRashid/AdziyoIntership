import React, { useEffect, useState } from "react";
import type { OrderStatus } from "../Types/types";

interface Props {
  status: OrderStatus;
}

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-200 text-yellow-800",
  in_transit: "bg-blue-200 text-blue-800",
  delivered: "bg-green-200 text-green-800",
  cancelled: "bg-red-200 text-red-800",
};

const StatusBadge: React.FC<Props> = ({ status }) => {
  const [prev, setPrev] = useState(status);

  useEffect(() => {
    if (prev !== status) setPrev(status);
  }, [status, prev]);

  return (
    <span
      className={`px-2 py-1 rounded font-semibold transition-colors duration-500 transform scale-95 hover:scale-100 ${statusColors[status]}`}
    >
      {status.replace("_", " ").toUpperCase()}
    </span>
  );
};

export default StatusBadge;
