import { createRoot } from "react-dom/client";
import { Button } from "@visible-ui/react/button";
import "@visible-ui/react/styles.css";

createRoot(document.getElementById("root")!).render(
  <main>
    <Button variant="primary">Consumer smoke</Button>
  </main>,
);
