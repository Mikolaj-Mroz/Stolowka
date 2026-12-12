"use client";

import { useState } from "react";

interface Props {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="tavern-search">
      <label htmlFor="search" className="sr-only">Search dish</label>
      <input
        id="search"
        type="search"
        placeholder="Search a dish..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch(e.target.value);
        }}
      />
    </div>
  );
}
