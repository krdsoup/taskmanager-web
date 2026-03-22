import ReactMarkdown from 'react-markdown';
import './MarkdownViewer.css';

export default function MarkdownViewer({ content }) {
  if (!content) return null;
  return (
    <div className="markdown-viewer">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
