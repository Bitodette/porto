import ReactMarkdown from "react-markdown";

export default function Markdown({ children }: { children?: string }) {
  if (!children) return null;

  return (
    <div className="markdown">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
