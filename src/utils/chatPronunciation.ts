// Keep the same readings for browser speech and the recording script.
export function chatPronunciation(text: string) {
  return text
    .replace(/正負の数(?!学|字|直線|式|量)/g, 'せいふのすう')
    .replace(/負の数(?!学|字|直線|式|量)/g, 'ふのすう')
    .replace(/正の数(?!学|字|直線|式|量)/g, 'せいのすう')
    .replaceAll('双子葉類', 'そうしようるい')
    .replaceAll('単子葉類', 'たんしようるい')
    .replaceAll('子葉', 'しよう');
}
