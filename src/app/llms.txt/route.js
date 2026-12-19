import { llmsTxt } from '@/lib/llms';

/* llms.txt: a short guide to the site for AI answer engines (see lib/llms). Built once at build time. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
