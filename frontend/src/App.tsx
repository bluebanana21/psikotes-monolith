import AppRouter from "./router/AppRouter";
import { LoadingProvider } from "./context/LoadingContext";
import Loading from "./components/loading/Loading";

function App() {
  return (
    <div>
      <LoadingProvider>
        <AppRouter />
        <Loading />
      </LoadingProvider>
    </div>
  );
}

export default App;

// import AppRouter from "./router/AppRouter";

// function App() {
//   return (
//     <div>
//       <AppRouter />
//     </div>
//   );
// }

// export default App;
