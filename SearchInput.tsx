import React from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const SearchInput: React.FC<Props> = ({ value, onChange }) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder="Search customer..."
    className="border rounded p-2 flex-1"
  />
);

export default SearchInput;
