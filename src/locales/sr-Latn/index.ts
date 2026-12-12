import type { Messages } from "../en";

import about from "./about.json";
import colophon from "./colophon.json";
import experience from "./experience.json";
import home from "./home.json";
import layout from "./layout.json";
import projects from "./projects.json";

/** Serbian, in Latin script. Checked key for key against English. */
const messages = { about, colophon, experience, home, layout, projects } satisfies Messages;

export default messages;
