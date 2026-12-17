import disciplines from "./disciplineList.js";
import features from "./features.js";
import { loadContent } from "../_lib/content.js";
// "All" plus one shareable page per discipline: /projects/ and /projects/<slug>/.
// The Personal Work filter shows only while the Personal Work page is public and a main project is
// also filed under it (collections filed only under Personal Work live on that page instead).
export default () => {
  const hasPersonalProjects = loadContent().projects.some((p) => p.disciplines.includes("personal-work") && p.disciplines.length > 1);
  return [{ slug: "", label: "All" }, ...disciplines.filter((d) => d.slug !== "personal-work" || (features.personalWork && hasPersonalProjects))];
};
