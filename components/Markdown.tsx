import React from 'react';
import { marked } from 'marked';

interface MarkdownProps {
  content: string;
  className?: string;
}

/**
 * Sanitasi HTML hasil parsing Markdown untuk mencegah XSS
 * (menghapus tag berbahaya, event handler inline, dan skema URL non-HTTP).
 */
const sanitizeHtml = (rawHtml: string): string => {
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return rawHtml
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
      .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '');
  }

  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  const blockedTags = ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'svg', 'math'];
  blockedTags.forEach((tag) => {
    doc.querySelectorAll(tag).forEach((el) => el.remove());
  });

  doc.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim();
      if (name.startsWith('on') || name === 'srcdoc') {
        el.removeAttribute(attr.name);
        continue;
      }
      if ((name === 'href' || name === 'src' || name === 'xlink:href') && val) {
        const safe = /^(https?:\/\/|\/|#|mailto:)/i.test(val);
        if (!safe) {
          el.removeAttribute(attr.name);
        }
      }
    }
    if (el.tagName.toLowerCase() === 'a') {
      const href = el.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    }
  });

  return doc.body.innerHTML;
};

const Markdown: React.FC<MarkdownProps> = ({ content, className = '' }) => {
  const parsed = marked.parse(content || '', {
    breaks: true,
    gfm: true,
  });
  const html = typeof parsed === 'string' ? sanitizeHtml(parsed) : '';

  return (
    <div
      className={`prose-legal ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default Markdown;
