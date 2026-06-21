import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// @ts-ignore: CSS module import without type declarations
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);