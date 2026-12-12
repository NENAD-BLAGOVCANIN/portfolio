import about from "./about.json";
import colophon from "./colophon.json";
import contact from "./contact.json";
import experience from "./experience.json";
import home from "./home.json";
import layout from "./layout.json";
import projects from "./projects.json";
import services from "./services.json";

/**
 * Every English string on the site, one namespace per page or feature.
 *
 * English is the reference locale: its shape is the type every other locale
 * is checked against (each one's `index.ts` declares `satisfies Messages`), so
 * a key added here and forgotten elsewhere is a type error rather than a blank
 * on the page.
 */
const messages = { about, colophon, contact, experience, home, layout, projects, services };

export type Messages = typeof messages;

export default messages;
