import React, { createContext, useContext, PropsWithChildren, useMemo } from "react";

// Create a generic context with default "undefined"
export function createGenericContext<T>() {
  // 1. Create the context
  const Context = createContext<T | undefined>(undefined);

  // 2. Custom hook to use the context
  function useGenericContext() {
    const value = useContext(Context);
    
    // More informative error handling with context name
    if (value === undefined) {
      throw new Error("useGenericContext must be used within its corresponding Provider");
    }

    return value;
  }

  // 3. Define the provider props type, making sure children are typed correctly
  type ProviderProps = PropsWithChildren<T>;

  // 4. Memoize the GenericProvider to avoid unnecessary re-renders
  const GenericProvider = React.memo(function GenericProvider(props: ProviderProps) {
    const { children, ...contextValue } = props;

    // Ensure context value conforms to the type `T`
    const value = useMemo(() => contextValue as T, [contextValue]);

    return (
      <Context.Provider value={value}>
        {children}
      </Context.Provider>
    );
  });

  // 5. Return the provider and the hook as a tuple
  return [GenericProvider, useGenericContext] as const;
}
