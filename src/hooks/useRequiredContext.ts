import { Context, useContext } from "react";

function useRequiredContext<T>(context?: Context<T>) {
  if (!context) throw new Error("Context doesn't exist!!!");
  const customContext = useContext(context);
  if (!customContext) throw new Error("Context doesn't Found!!!");
  return customContext;
}

export default useRequiredContext;
