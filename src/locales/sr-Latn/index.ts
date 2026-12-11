import type { Messages } from "../en";

import home from "./home.json";
import layout from "./layout.json";

/** Serbian, in Latin script. Checked key for key against English. */
const messages = { home, layout } satisfies Messages;

export default messages;
