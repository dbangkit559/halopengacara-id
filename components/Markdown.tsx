
import React from 'react';
import { marked } from 'marked';

interface MarkdownProps {
  content: string;
  className?: string;
}

const Markdown: React.FC<MarkdownProps> = ({ content, className = "" }) => {
  // Configure marked for safe and clean output
  const html = marked.parse(content, {
    breaks: true,
    gfm: true
  });

  return (
    <div 
      className={`prose-legal ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default Markdown;
