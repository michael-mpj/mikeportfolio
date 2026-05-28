import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { registerSW } from "virtual:pwa-register";
import { router } from "./app/router";
import "./i18n";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./assets/css/plugins.css";
import "./assets/css/base.css";
import "./assets/css/style.css";

registerSW({
  immediate: true,
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
