// # IMPORT CONTEXT
import { ErrorContextProvider } from "./context/ErrorContext";

// # IMPORT PAGES
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <ErrorContextProvider>
      <HomePage />
    </ErrorContextProvider>
  );
}
