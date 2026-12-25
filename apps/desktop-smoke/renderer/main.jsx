import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../../packages/tokens/generated/tokens.css";
import "../../../packages/react/dist/visible-ui.css";
import "../../../packages/charts/dist/visible-ui-charts.css";
import { App } from "./App.jsx";
import "./styles.css";

const root = document.getElementById("root");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
