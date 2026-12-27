import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SITE_URL,
  SKILLS,
  SUMMARY,
  type Bullet,
} from "@/lib/resume-data";

const bullets = (items: Bullet[]) =>
  items.map((b) => `- **${b.label}:** ${b.text}`).join("\n");

function contactLines() {
  return [
    `- Email: ${PROFILE.email}`,
    `- Phone: ${PROFILE.phone}`,
    `- Location: ${PROFILE.location}, Vietnam`,
    `- LinkedIn: ${PROFILE.linkedin}`,
    `- GitHub: ${PROFILE.github}`,
    `- Website: ${PROFILE.website}`,
  ].join("\n");
}

function resumeBody() {
  return [
    "## Summary",
    SUMMARY,
    "## Technical Skills",
    SKILLS.map((s) => `- **${s.label}:** ${s.value}`).join("\n"),
    "## Work Experience",
    ...EXPERIENCE.map(
      (e) =>
        `### ${e.company} (${e.period})\n\n*${e.role}* — ${e.location}\n\n${bullets(e.bullets)}`,
    ),
    "## Projects",
    ...PROJECTS.map(
      (p) =>
        `### ${p.title} (${p.period})\n\n*${p.role}* — [GitHub](${p.repo})\n\n${bullets(p.bullets)}`,
    ),
    "## Education",
    [
      `### ${EDUCATION.school} (${EDUCATION.period})`,
      `*${EDUCATION.degree}* — ${EDUCATION.location}`,
      ...(EDUCATION.notes.length > 0
        ? [EDUCATION.notes.map((n) => `- ${n}`).join("\n")]
        : []),
    ].join("\n\n"),
    "## Certifications",
    CERTIFICATIONS.map(
      (c) => `- [${c.name}](${c.url}) — ${c.issuer} (${c.period})`,
    ).join("\n"),
  ].join("\n\n");
}

export function homeMarkdown() {
  return `# ${PROFILE.name} (${PROFILE.alias}) — Portfolio

${PROFILE.title} based in ${PROFILE.location}, Vietnam.

- Portfolio: ${SITE_URL}/
- Resume: ${SITE_URL}/resume (Markdown: ${SITE_URL}/resume.md)

${resumeBody()}

## Contact

${contactLines()}

You can also reach out through the contact form at ${SITE_URL}/#contact.
`;
}

export function resumeMarkdown() {
  return `# ${PROFILE.name} — Resume

**${PROFILE.title}**

${contactLines()}

${resumeBody()}
`;
}

/** Wrap a markdown string in a response with the headers agents look for. */
export function markdownResponse(markdown: string) {
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Rough estimate (~4 chars per token), as used by Markdown for Agents.
      "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
      Vary: "Accept",
    },
  });
}
