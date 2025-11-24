import React from "react";
import type { OrderStatus } from "../Types/types";

interface Props {
  value: OrderStatus | "all";
  onChange: (val: OrderStatus | "all") => void;
}

const FiltersBar: React.FC<Props> = ({ value, onChange }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value as OrderStatus | "all")}
    className="border rounded p-2"
  >
    <option value="all">All Status</option>
    <option value="pending">Pending</option>
    <option value="in_transit">In Transit</option>
    <option value="delivered">Delivered</option>
    <option value="cancelled">Cancelled</option>
  </select>
);

export default FiltersBar;
