import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import "@visible-ui/charts/styles.css";
import "./docs.css";
import { App } from "./App";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
