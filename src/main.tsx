import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { INITIAL_DATA_ID, setInitialData } from "./lib/initialData";
import "./index.css";

const root = document.getElementById("root")!;

if (root.dataset.prerendered === window.location.pathname) {
  const json = document.getElementById(INITIAL_DATA_ID)?.textContent;
  if (json) setInitialData(JSON.parse(json));
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
