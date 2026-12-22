import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import "./docs.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
