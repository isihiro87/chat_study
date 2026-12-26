const SPEAKER_SVG =
  '<svg class="speaker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

// Keep the tags around an example intact, including emphasis inside a sentence.
const sentence =
  /[A-Za-z][A-Za-z’'-]*(?:(?:,\s*|\s+)[A-Za-z0-9][A-Za-z0-9’'-]*)*[.!?]?/g;

export function englishExamples(text: string, specified: string[] = []) {
  const examples: { end: number; line: string }[] = [];
  for (const match of text.matchAll(sentence)) {
    const line = match[0];
    if (
      !/[.!?]$/.test(line) &&
      !specified.includes(line) &&
      !(/^[A-Z]/.test(line) && /\s/.test(line))
    )
      continue;
    if (/^(?:Part|Unit|Lesson|Step|P)\b/i.test(line) || /^[A-Z]\.$/.test(line))
      continue;
    if (
      text[match.index! - 1] === '_' ||
      /^\s*[_（(]\s*[_＿)]/.test(text.slice(match.index! + line.length))
    )
      continue;
    examples.push({ end: match.index! + line.length, line });
  }
  return examples;
}

export function injectSpeakerIcons(
  html: string,
  specified: string[] = []
): string {
  if (!/[A-Za-z]/.test(html)) return html;
  const template = document.createElement('template');
  template.innerHTML = html;
  const nodes: { start: number; node: Text }[] = [];
  let text = '';
  function visit(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      nodes.push({ start: text.length, node: node as Text });
      text += node.textContent;
      return;
    }
    if (node.nodeName === 'BR') {
      text += '。';
      return;
    }
    if (['RT', 'RP', 'SVG', 'BUTTON'].includes(node.nodeName)) return;
    node.childNodes.forEach(visit);
  }
  visit(template.content);
  const examples = englishExamples(text, specified);
  if (!examples.length) return html;
  for (const { end, line } of examples.reverse()) {
    const entry = nodes
      .slice()
      .reverse()
      .find((e) => e.start < end);
    if (!entry) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'speakable-inline';
    button.dataset.speakText = line;
    button.setAttribute('aria-label', '英文を聞く　' + line);
    button.innerHTML = SPEAKER_SVG;
    entry.node.splitText(end - entry.start).before(button);
  }
  return template.innerHTML;
}
