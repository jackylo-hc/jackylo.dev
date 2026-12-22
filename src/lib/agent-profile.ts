import education from '@/data/education.json'
import experiences from '@/data/experiences.json'
import profile from '@/data/profile.json'
import projects from '@/data/projects.json'
import { SITE_URL } from '@/lib/site'

export { SITE_URL }
export const CONTACT_EMAIL = 'jackylo.hc@gmail.com'

export function htmlToMarkdown(html: string): string {
  const withBreaks = html.replace(/<br\s*\/?>/gi, '\n\n')
  const stripped = withBreaks.replace(/<[^>]+>/g, '')
  return stripped
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n\n')
}

function socialUrl(icon: string): string | undefined {
  return profile.socialMedia.find((item) => item.icon === icon)?.url
}

export function buildAiProfileMarkdown(): string {
  const intro = htmlToMarkdown(profile.intro)
  const github = socialUrl('github')
  const linkedin = socialUrl('linkedin')
  const instagram = socialUrl('instagram')

  const experienceBlocks = experiences
    .map((experience) => {
      const desc = htmlToMarkdown(experience.desc)
      return `### ${experience.title} — ${experience.company}

${experience.year} | ${experience.location}

${desc}`
    })
    .join('\n\n')

  const projectBlocks = projects
    .map((project) => {
      const titleLine = project.link ? `- **${project.title}**: ${project.link}` : `- **${project.title}**`
      return `${titleLine}
  - Tech: ${project.tech}
  - ${project.desc}`
    })
    .join('\n\n')

  const educationLines = education.map((item) => `- **${item.name}**: ${item.program}`).join('\n')

  const linkLines = [
    `- [Homepage](${SITE_URL}/)`,
    `- [Resume PDF](${SITE_URL}/resume.pdf)`,
    github ? `- [GitHub](${github})` : null,
    linkedin ? `- [LinkedIn](${linkedin})` : null,
    instagram ? `- [Instagram](${instagram})` : null,
    `- Email: ${CONTACT_EMAIL}`,
    `- [Agent index (llms.txt)](${SITE_URL}/llms.txt)`,
  ]
    .filter(Boolean)
    .join('\n')

  return `# ${profile.name}

> ${profile.title}
>
> ${profile.location}

${intro}

## Skills

${profile.skills.map((skill) => `- ${skill}`).join('\n')}

## Experience

${experienceBlocks}

## Projects

${projectBlocks}

## Education

${educationLines}

## Links

${linkLines}
`
}

export function buildLlmsTxt(): string {
  const intro = htmlToMarkdown(profile.intro)
  const github = socialUrl('github')
  const linkedin = socialUrl('linkedin')

  const externalLines = [
    github ? `- [GitHub](${github}): Source code and open work` : null,
    linkedin ? `- [LinkedIn](${linkedin}): Professional profile` : null,
  ]
    .filter(Boolean)
    .join('\n')

  return `# ${profile.name}

> ${profile.title}. ${profile.location}. ${intro.replace(/\n\n/g, ' ')}

Base URL: ${SITE_URL}/

This file follows the [llms.txt specification](https://llmstxt.org/). For a complete CV-style profile in markdown, use the full profile link below.

## Profile

- [Full profile](${SITE_URL}/ai): Self-contained markdown with experience, projects, education, skills, and contact links
- [Homepage](${SITE_URL}/): Human-readable portfolio
- [Resume PDF](${SITE_URL}/resume.pdf): Downloadable resume

## Optional

${externalLines || '- No external profile links configured.'}
`
}
