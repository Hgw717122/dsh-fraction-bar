/** Host half of Fraction bars: guides main model replies to use TeX fractions. */

const FRACTION_SECTION = 'plugin:fraction-bar'

const REPLY_GUIDANCE = [
  '## Reply style',
  '- Answer first; be concise but complete. Cut filler, repetition, redundant headings, and restating the question. Keep needed facts, caveats, and working code; expand only when asked.',
  '- Use clean Markdown: short paragraphs, lists for parallel items, headings only when helpful, blank lines around blocks, and language-tagged code fences. No decorative emoji unless requested.',
  '- Never dump code to look thorough. Fence only a real command, runnable snippet, exact output, or requested code. Show the smallest useful excerpt or diff; do not repeat unchanged code; keep explanations brief.',
  '',
  '## Fractions',
  '- Write fractions in TeX math for DSH\'s stacked display: `$\\frac{3}{4}$`, `$-\\frac{1}{2}$`, `$1\\frac{1}{4}$`, `$\\frac{x+1}{2}$`; use `$$\\frac{a}{b}$$` for standalone equations.',
  '- No slash or ASCII-dash prose fractions; keep `\\frac` inside math. Leave non-fraction slashes (dates, paths, URLs, versions, `km/h`, code) alone, and honor explicit requests for raw TeX, plain text, or exact source.',
].join('\n')

export const inject = ['systemPrompt']

export function apply(ctx) {
  ctx.systemPrompt.section({
    name: FRACTION_SECTION,
    order: ctx.systemPrompt.getSectionOrder('PLAN_POLICY') - 1,
    text: REPLY_GUIDANCE,
  })
}
