// context/SearchContext.tsx
import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  ChangeEvent,
} from "react";

// Define the shape of the search context
interface SearchContextType {
  searchTerm: string;
  handleEventSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleStringSearchChange: (value: string) => void;
}

// Create the Search Context with the appropriate default value
const SearchContext = createContext<SearchContextType | undefined>(undefined);

// Custom hook to use the SearchContext
export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};

// Define the props for the SearchProvider component
interface SearchProviderProps {
  children: ReactNode;
}

// SearchProvider component that will be used to wrap pages or layouts
export const SearchProvider = ({
  children,
}: SearchProviderProps): React.JSX.Element => {
  const [searchTerm, setSearchTerm] = useState<string>(""); // Search state

  const handleEventSearchChange = (
    event: ChangeEvent<HTMLInputElement>
  ): void => {
    const value = event.target.value;
    setSearchTerm(value); // Updates the search term
  };

  const handleStringSearchChange = (value: string): void => {
    setSearchTerm(value); // Updates the search term
  };

  return (
    <SearchContext.Provider
      value={{
        searchTerm,
        handleEventSearchChange,
        handleStringSearchChange,
      }}
    >
      {children} {/* Children components can access the search state */}
    </SearchContext.Provider>
  );
};
