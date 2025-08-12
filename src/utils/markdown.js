import { marked } from 'marked';

export function processMarkdown(markdown) {
  // Configure marked options
  marked.use({
    headerIds: true,
    mangle: false
  });
  
  // Process the markdown to HTML
  return marked.parse(markdown);
}

export function extractExcerpt(markdown, length = 150) {
  // Remove headers, lists, and other markdown elements to get just text
  const text = markdown
    .replace(/#{1,6}\s.+/g, '') // Remove headers
    .replace(/\*\s.+/g, '') // Remove list items
    .replace(/\[.+\]\(.+\)/g, '') // Remove links
    .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
    .replace(/\*(.*?)\*/g, '$1') // Remove italics
    .replace(/\n+/g, ' ') // Replace multiple newlines with space
    .trim();
  
  // Return the excerpt with the specified length
  if (text.length <= length) {
    return text;
  }
  
  return text.substring(0, length) + '...';
}