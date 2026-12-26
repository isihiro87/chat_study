// Render one self-contained page at a time. This keeps Japanese fonts and
// charts consistent with the preview without uploading any study records.
async function render(page, css, canvas) {
  const copy = page.cloneNode(true);
  await Promise.all(
    [...copy.querySelectorAll('img')].map(async (image) => {
      const response = await fetch(image.src);
      if (!response.ok) throw Error('Flag unavailable');
      const blob = await response.blob();
      image.src = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      });
    })
  );
  const markup = new XMLSerializer().serializeToString(copy);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 794 1123">
    <foreignObject width="794" height="1123">
      <body xmlns="http://www.w3.org/1999/xhtml" class="${page.ownerDocument.body.className}">
      <style>${css} section{margin:0;box-shadow:none}</style>${markup}</body>
    </foreignObject></svg>`;
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await image.decode();
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(Error('JPEG encoding failed'))),
      'image/jpeg',
      0.94
    )
  );
}

// Minimal PDF with one JPEG per A4 page. Track byte offsets, including binary
// streams, for the cross-reference table.
export async function savePdf(doc, title, progress) {
  const pages = [...doc.querySelectorAll('section')];
  const css = [...doc.styleSheets[0].cssRules]
    .filter((rule) => rule.type === 1)
    .map((rule) => rule.cssText)
    .join('\n');
  const canvas = document.createElement('canvas');
  canvas.width = 1588;
  canvas.height = 2246;
  const chunks = [],
    offsets = [0];
  let size = 0;
  function append(part) {
    chunks.push(part);
    size += typeof part === 'string' ? part.length : part.size;
  }
  function object(value, stream) {
    offsets.push(size);
    append(offsets.length - 1 + ' 0 obj\n<< ' + value);
    if (stream) {
      append(' /Length ' + stream.size + ' >>\nstream\n');
      append(stream);
      append('\nendstream\n');
    } else append(' >>\n');
    append('endobj\n');
  }
  append('%PDF-1.4\n');
  object('/Type /Catalog /Pages 2 0 R');
  object(
    '/Type /Pages /Count ' +
      pages.length +
      ' /Kids [' +
      pages.map((_, i) => 4 + i * 2 + ' 0 R').join(' ') +
      ']'
  );
  object('', new Blob(['q 595.28 0 0 841.89 0 0 cm /Sheet Do Q']));
  for (const [index, page] of pages.entries()) {
    progress(index + 1, pages.length);
    const jpg = await render(page, css, canvas);
    object(
      '/Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Sheet ' +
        (5 + index * 2) +
        ' 0 R >> >> /Contents 3 0 R'
    );
    object(
      `/Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,
      jpg
    );
  }
  if (!doc.defaultView) return;
  const start = size;
  append('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1))
    append(String(offset).padStart(10, '0') + ' 00000 n \n');
  append(
    'trailer\n<< /Size ' +
      offsets.length +
      ' /Root 1 0 R >>\nstartxref\n' +
      start +
      '\n%%EOF\n'
  );
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/pdf' }));
  a.download = title + '.pdf';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
