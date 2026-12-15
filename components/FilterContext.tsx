"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface FilterContextType {
  selectedSkill: string | null;
  setSelectedSkill: (skill: string | null) => void;
  clearSkillFilter: () => void;
}

const FilterContext = createContext<FilterContextType>({
  selectedSkill: null,
  setSelectedSkill: () => {},
  clearSkillFilter: () => {},
});

export const useFilter = () => useContext(FilterContext);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const clearSkillFilter = () => setSelectedSkill(null);

  return (
    <FilterContext.Provider
      value={{
        selectedSkill,
        setSelectedSkill,
        clearSkillFilter,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}
