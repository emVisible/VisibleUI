import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  TextField,
} from "../../../packages/react/dist/index.js";
import {
  BarChart,
  LineChart,
} from "../../../packages/charts/dist/web.js";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
  { month: "Mar", desktop: 136, mobile: 104 },
  { month: "Apr", desktop: 176, mobile: 128 },
];
const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];

export function App() {
  const [mode, setMode] = useState("light");
  const [name, setName] = useState("Ametrine");

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.__VISIBLEUI_DESKTOP_READY__ = true;
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="desktop-shell" data-desktop-smoke>
      <header className="desktop-shell__head">
        <p className="desktop-shell__eyebrow">VISIBLEUI · ELECTRON SMOKE</p>
        <h1>Same Web renderer, inside a desktop shell</h1>
        <p>
          @visible-ui/react + @visible-ui/charts/web · Chromium {typeof window !== "undefined" ? navigator.userAgent.match(/Chrome\/[\d.]+/)?.[0] : ""} ·
          platform {window.desktop?.platform ?? "unknown"}
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Native shell, Web components</CardTitle>
          <CardDescription>
            contextIsolation, sandbox and no nodeIntegration; the renderer never imports Node or Electron APIs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="desktop-shell__row">
            <TextField
              label="Workspace"
              value={name}
              onChange={(event) => setName(event.target.value)}
              description="Values stay inside this renderer."
            />
            <Badge tone="success" dot>Desktop ready</Badge>
            <Badge tone="accent">Chromium</Badge>
          </div>
          <LineChart
            data={traffic}
            xKey="month"
            series={series}
            height={240}
            locale="en-US"
            ariaLabel="Desktop traffic"
          />
          <div className="desktop-shell__row desktop-shell__row--charts">
            <BarChart
              data={traffic}
              xKey="month"
              series={series}
              stacked
              height={220}
              locale="en-US"
              ariaLabel="Desktop traffic bars"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="primary">Save changes</Button>
          <Button variant="secondary" onClick={() => setMode(mode === "light" ? "dark" : "light")}>
            Toggle {mode === "light" ? "Dark" : "Light"} mode
          </Button>
          <Button variant="ghost">Cancel</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
