import { Provider } from "react-redux";
import { RouterProvider } from "react-router/dom";
import { PersistGate } from "redux-persist/integration/react";
import LoadingAnimation from "./components/Shared/LoadingAnimation";
import { Toaster } from "./components/ui/sonner";
import router from "./routes";
import { persistor, store } from "./store";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingAnimation />} persistor={persistor}>
        <RouterProvider router={router} />
        <Toaster position="top-center" richColors duration={3000} />
      </PersistGate>
    </Provider>
  );
}

export default App;
