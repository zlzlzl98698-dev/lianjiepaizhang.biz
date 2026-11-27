function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Render safe inline Markdown (`code`, **bold**, [label](href)) for frontmatter strings
 * rendered outside Remark body slots (e.g., quickAnswer, FAQ items, intro summaries).
 */
export function renderInlineMarkdown(text: string): string {
  if (!text) return '';
  const codeTokens: string[] = [];
  let out = escapeHtml(text);

  // Protect inline code spans first
  out = out.replace(/`([^`]+)`/g, (_, code: string) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${code}</code>`);
    return `\u0000CODE_${idx}\u0000`;
  });

  // Render **bold** robustly even adjacent to CJK punctuation
  out = out.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');

  // Render safe relative or https links [label](url)
  out = out.replace(/\[([^\]]+)\]\(((?:\/|https?:\/\/)[^\s)]+)\)/g, (_m, label: string, href: string) => {
    const safeHref = href.replace(/"/g, '&quot;');
    const isExternal = safeHref.startsWith('http');
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safeHref}" class="text-[#2563EB] underline underline-offset-2 hover:text-[#173B57]"${attrs}>${label}</a>`;
  });

  // Restore inline code spans
  out = out.replace(/\u0000CODE_(\d+)\u0000/g, (_m, idxStr: string) => codeTokens[Number(idxStr)] ?? '');
  return out;
}

/**
 * Strip inline Markdown markers for clean JSON-LD structured data and card plain-text previews.
 */
export function stripInlineMarkdown(text: string): string {
  if (!text) return '';
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([\s\S]+?)\*\*/g, '$1')
    .trim();
}
