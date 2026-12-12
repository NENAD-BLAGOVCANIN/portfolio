import type { Messages } from "../en";

import about from "./about.json";
import colophon from "./colophon.json";
import contact from "./contact.json";
import experience from "./experience.json";
import home from "./home.json";
import layout from "./layout.json";
import projects from "./projects.json";
import services from "./services.json";

/** Serbian, in Latin script. Checked key for key against English. */
const messages = { about, colophon, contact, experience, home, layout, projects, services } satisfies Messages;

export default messages;
