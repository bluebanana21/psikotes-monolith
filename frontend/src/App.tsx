import AppRouter from "./router/AppRouter";
import { LoadingProvider } from "./context/LoadingContext";
import Loading from "./components/loading/Loading";

function App() {
  return (
    <div>
      <LoadingProvider>
        <Loading>
          <AppRouter />
        </Loading>
      </LoadingProvider>

    </div>
  );
}

export default App;
