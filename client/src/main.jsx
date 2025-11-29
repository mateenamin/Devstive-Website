import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Router from "./Routes/Route.jsx";
import { store } from "./Redux/store/store.js";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrap the entire app with the CategoriesProvider */}
    <Provider store={store}>
      <Router />
    </Provider>
  </StrictMode>
);
