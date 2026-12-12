"use client";

import { useState } from "react";

interface Props {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="tawerna-search">
      <label htmlFor="szukaj" className="sr-only">Szukaj dania</label>
      <input
        id="szukaj"
        type="search"
        placeholder="Szukaj potrawy..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch(e.target.value);
        }}
      />
    </div>
  );
}
