import { renderToString } from "react-dom/server";
import { App } from "./App";
import { Lang } from "./content";
export { names, content } from "./content";
export { brand } from "./brand";
export const render = (initial: Lang) =>
  renderToString(<App initial={initial} />);
