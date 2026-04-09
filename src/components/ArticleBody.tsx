import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@/lib/types";

const components = {
  block: {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">
        {children}
      </h3>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-gray-600 leading-relaxed mb-5">{children}</p>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-pink-300 pl-4 italic text-gray-500 my-6">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-gray-900">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    link: ({
      value,
      children,
    }: {
      value?: { href?: string };
      children?: React.ReactNode;
    }) => (
      <a
        href={value?.href}
        className="text-pink-600 underline hover:text-pink-700"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
};

export default function ArticleBody({
  body,
  inlineCta,
}: {
  body: PortableTextBlock[];
  inlineCta?: React.ReactNode;
}) {
  if (!inlineCta) {
    return (
      <div className="prose-custom max-w-none">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <PortableText value={body as any} components={components as any} />
      </div>
    );
  }

  // Insert inline CTA after the 2nd paragraph
  let paragraphCount = 0;
  let insertIndex = -1;
  for (let i = 0; i < body.length; i++) {
    if (body[i].style === "normal" || !body[i].style) {
      paragraphCount++;
      if (paragraphCount === 2) {
        insertIndex = i + 1;
        break;
      }
    }
  }

  if (insertIndex === -1) {
    insertIndex = body.length;
  }

  const before = body.slice(0, insertIndex);
  const after = body.slice(insertIndex);

  return (
    <div className="prose-custom max-w-none">
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <PortableText value={before as any} components={components as any} />
      {inlineCta}
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <PortableText value={after as any} components={components as any} />
    </div>
  );
}
