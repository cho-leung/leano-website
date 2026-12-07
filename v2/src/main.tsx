import { hydrateRoot, createRoot } from "react-dom/client";
import { App } from "./App";
import { Lang } from "./content";
import "./style.css";
const root = document.getElementById("root")!;
const app = <App initial={(root.dataset.lang || "en") as Lang} />;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
