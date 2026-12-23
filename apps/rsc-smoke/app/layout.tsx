import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@visible-ui/react/styles.css";

export const metadata: Metadata = {
  title: "VisibleUI RSC smoke",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-mode="light">
      <body>{children}</body>
    </html>
  );
}
