import { exploring } from "./exploring";
import { profile } from "./profile";
import { projects } from "./projects";
import { experience } from "./experience";
import { skills } from "./skills";
import { certifications } from "./certifications";

export const knowledgeBase = `
WAYORA had eight members in total, including Marwan as team leader.

=== CURRENT INTERESTS ===
${exploring.map(t=>t.copy).join("\n")}

=== PROFILE ===
Name: ${profile.name}
Title: ${profile.title}
Location: ${profile.location}
Email: ${profile.email}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}
Summary: ${profile.summary}
Tagline: ${profile.tagline}

=== PROJECTS ===
${projects
  .map(
    (p) =>
      `- ${p.title}: ${p.description} ${"details" in p ? p.details?.join(" ") ?? "" : ""} | Live: ${p.live || "unlisted"} | GitHub: ${p.github || "unlisted"} | Tech: ${p.tech.join(", ")} | Highlight: ${p.highlight || "N/A"}`
  )
  .join("\n")}

=== EXPERIENCE ===
${experience
  .map(
    (e) =>
      `- ${e.role} at ${e.company} (${e.period}, ${e.location}):\n${e.points.map((pt) => `  • ${pt}`).join("\n")}`
  )
  .join("\n\n")}

=== SKILLS ===
${skills
  .map((s) => `- ${s.category}: ${s.items.join(", ")}`)
  .join("\n")}

=== CERTIFICATIONS ===
${certifications
  .map((c) => `- ${c.title} — ${c.issuer} (${c.date})`)
  .join("\n")}
`;