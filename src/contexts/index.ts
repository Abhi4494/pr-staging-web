import React, { createContext, SetStateAction } from "react";

export const SearchTermContext = createContext<{searchTerm: string, setSearchTerm: React.Dispatch<SetStateAction<string>>} | null>(null);