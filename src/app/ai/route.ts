import { buildAiProfileMarkdown } from '@/lib/agent-profile'

export const dynamic = 'force-static'

export function GET() {
  return new Response(buildAiProfileMarkdown(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  })
}
