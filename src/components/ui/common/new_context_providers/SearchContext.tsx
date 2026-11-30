// context/SearchContext.tsx
import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  ChangeEvent,
} from "react";
import { useSearchQuerySeed } from "@/hooks/useSearchQuerySeed";

// Define the shape of the search context
interface SearchContextType {
  searchTerm: string;
  handleEventSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleStringSearchChange: (value: string) => void;
  // True only when this provider opted into `seedSearchFromUrl` AND a valid
  // ?search= param was actually applied on landing. Consumers use it for the
  // one-shot scroll-to-results after the seeded fetch renders (2026-08-13);
  // always false on plain landings and on providers that didn't opt in.
  seededSearchFromUrl: boolean;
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
  // Opt-in (default OFF so the other SearchProvider consumers —
  // explore-opportunities, mcr/pcr-reports-search, /search/[slug] — are
  // untouched): seed the initial searchTerm from the `?search=` query param
  // that the websearch "View All" buttons append. Enabled only by the
  // /cost-analysis and /news-and-articles provider sites (2026-08-13).
  seedSearchFromUrl?: boolean;
}

// SearchProvider component that will be used to wrap pages or layouts
export const SearchProvider = ({
  children,
  seedSearchFromUrl = false,
}: SearchProviderProps): React.JSX.Element => {
  const [searchTerm, setSearchTerm] = useState<string>(""); // Search state

  // Mount-only ?search= seed (no-op unless opted in). Runs AFTER child
  // effects (React runs effects bottom-up), so CostAnalysisContainer's own
  // mount call `handleStringSearchChange(slug)` (slug = "" on /cost-analysis)
  // can never clobber the seeded value.
  const urlSeedApplied = useSearchQuerySeed((value) => {
    if (seedSearchFromUrl) setSearchTerm(value);
  });
  // Only report "seeded" when the seed was actually USED — the hook flags any
  // valid param, but non-opted-in providers ignore its value, and they must
  // not scroll (e.g. /search/[slug] shares this provider without opting in).
  const seededSearchFromUrl = seedSearchFromUrl && urlSeedApplied;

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
        seededSearchFromUrl,
      }}
    >
      {children} {/* Children components can access the search state */}
    </SearchContext.Provider>
  );
};
