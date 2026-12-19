import { llmsFullTxt } from '@/lib/llms';

/* llms-full.txt: every project's facts and every FAQ answer as plain text for AI answer engines (see lib/llms). */
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
