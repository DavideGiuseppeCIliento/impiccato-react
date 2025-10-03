// # IMPORT DEPENDENCES
import { createContext, useState } from "react";

export const ErrorContext = createContext(); // ## CREO CONTEXT

// ## CREO PROVIDER
export function ErrorContextProvider({ children }) {
  const [errorCount, setErrorCount] = useState(0);

  const endGame = errorCount >= 6;

  return (
    <ErrorContext.Provider value={{ errorCount, setErrorCount, endGame }}>
      {children}
    </ErrorContext.Provider>
  );
}
