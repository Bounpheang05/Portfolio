import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Self-hosted fonts: no render-blocking request to Google before text shows
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/noto-sans-lao";
import "./index.css";
import { router } from "./router/router.tsx";
import { RouterProvider } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  </StrictMode>
);
