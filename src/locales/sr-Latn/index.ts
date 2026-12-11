import type { Messages } from "../en";

import experience from "./experience.json";
import home from "./home.json";
import layout from "./layout.json";
import projects from "./projects.json";

/** Serbian, in Latin script. Checked key for key against English. */
const messages = { experience, home, layout, projects } satisfies Messages;

export default messages;
