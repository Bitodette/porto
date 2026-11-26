import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";

const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "figure", "figcaption"],
};

export default function Markdown({ children }: { children?: string }) {
  if (!children) return null;

  return (
    <div className="markdown">
      <ReactMarkdown
        rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
        components={{
          figcaption: ({ children }) => (
            <figcaption>
              <strong>Figure:</strong> {children}
            </figcaption>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}