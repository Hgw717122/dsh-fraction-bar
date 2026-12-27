/** Host half of Fraction bars: guides main model replies to use TeX fractions. */

const FRACTION_SECTION = 'plugin:fraction-bar'

const FRACTION_GUIDANCE = [
  '## Fraction display',
  'When a reply expresses a fraction — a part of a whole, a quotient, a rational number, or an algebraic fraction — typeset it as TeX so the chat displays the numerator above the denominator with a horizontal fraction bar.',
  '',
  '- In prose, write fractions inside math delimiters: `$\\frac{3}{4}$`, `$-\\frac{3}{4}$`, `$1\\frac{1}{2}$`, or `$\\frac{x+1}{2}$`. Never draw a prose fraction with a slash, a lone hyphen, repeated dashes, or multi-line ASCII art.',
  '- Use inline `$...$` inside a sentence, and display math `$$\\frac{a}{b}$$` for a standalone equation. Keep every `\\frac` inside math delimiters.',
  '- Leave non-fraction slashes alone, including dates, file paths, URLs, versions, ratio labels written with a colon, unit abbreviations such as km/h, and ordinary code.',
  '- Inside fenced code blocks or inline code, follow the code\'s language and do not insert TeX unless the user explicitly asks for TeX there.',
  '- If the user explicitly requests raw TeX, plain text, slash notation, or exact source code, honor that request instead.',
].join('\n')

export const inject = ['systemPrompt']

export function apply(ctx) {
  ctx.systemPrompt.section({
    name: FRACTION_SECTION,
    order: ctx.systemPrompt.getSectionOrder('PLAN_POLICY') - 1,
    text: FRACTION_GUIDANCE,
  })
}
