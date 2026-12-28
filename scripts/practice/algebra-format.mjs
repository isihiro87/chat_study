import katex from 'katex';

function latex(source) {
  // Only the notation used by algebra.mjs. Group radicals before fractions.
  return source
    .replaceAll('cm', '\\mathrm{cm}')
    .replaceAll('π', '\\pi ')
    .replaceAll('³', '^{3}')
    .replaceAll('°', '^{\\circ}')
    .replaceAll('−', '-')
    .replaceAll('²', '^{2}')
    .replaceAll('×', '\\times ')
    .replaceAll('÷', '\\div ')
    .replaceAll('±', '\\pm ')
    .replaceAll('≠', '\\ne ')
    .replace(
      /√\(([^()]+)\)|√(\d+)/g,
      (_, expr, n) => '\\sqrt{' + (expr || n) + '}'
    )
    .replace(/\(([^()]+)\)\/\(2a\)/g, '\\dfrac{$1}{2a}')
    .replace(
      /(?:\(([^()]+)\)|(\d+|[xyk]))\/(\\sqrt\{\d+\}|\d+|x)/g,
      (_, group, single, den) =>
        '\\dfrac{' + (group || single) + '}{' + den + '}'
    );
}

export function mathText(text, escape, tex = false) {
  return text
    .split(/([0-9xyabckmπ.°³²√±≠=+−×÷(),/ -]+)/g)
    .map((part, i) => {
      const source = part.trim();
      if (i % 2 === 0 || !/[0-9xyabckπ]/.test(source)) return escape(part);
      if (tex) return part.replace(source, () => '$' + latex(source) + '$');
      const markup = katex
        .renderToString(latex(source), { output: 'mathml' })
        .replace(/<annotation.*?<\/annotation>/gs, '')
        .replace(
          'class="katex"',
          'class="katex" data-formula="' + source + '"'
        );
      return part.replace(source, () => markup);
    })
    .join('');
}
