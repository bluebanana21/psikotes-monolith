import AppRouter from "./router/AppRouter";
import { LoadingProvider } from "./context/LoadingContext";
import Loading from "./components/loading/Loading";
import ReactDOM from "react-dom/client";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <LoadingProvider>
          <AppRouter />
          <Loading />
        </LoadingProvider>
      </QueryClientProvider>
    </div>
  );
}

export default App;
