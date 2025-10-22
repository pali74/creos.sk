let highlighter: any = null;

export async function highlight(code: string, lang = 'text') {
  if (!highlighter) {
  const shiki = await import('shiki');
  highlighter = await shiki.createHighlighter({ themes: ['nord'], langs: [] });
  }
  try {
    const html = highlighter.codeToHtml(code, { lang });
    return html;
  } catch (err) {
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return `<pre><code>${escaped}</code></pre>`;
  }
}
