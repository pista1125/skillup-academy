import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { cn } from '@/lib/utils';

/** Az „a) … b) …” részkérdések új sorba kerüljenek (sima sortörésből kemény sortörés). */
const withSubQuestionBreaks = (md: string) => md.replace(/\n(?=\*{0,2}[a-h]\)\*{0,2} )/g, '  \n');

/** Sorközi markdown + KaTeX (bekezdés nélkül) – kvízkérdésekhez, válaszokhoz. */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex]}
      components={{
        p: ({ children }) => <span className="block [&+&]:mt-1.5">{children}</span>,
        strong: ({ children }) => <strong className="font-black">{children}</strong>,
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

/** Markdown + KaTeX a felvételi leckeblokkokhoz, egységes tipográfiával. */
export function LessonMarkdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn('text-[15px] text-slate-700 leading-relaxed', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          p: ({ children }) => <p className="my-2 first:mt-0 last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="my-2 pl-5 list-disc space-y-1 marker:text-purple-400">{children}</ul>,
          ol: ({ children }) => <ol className="my-2 pl-5 list-decimal space-y-1 marker:text-purple-500 marker:font-bold">{children}</ol>,
          li: ({ children }) => <li className="pl-1">{children}</li>,
          strong: ({ children }) => <strong className="font-bold text-slate-900">{children}</strong>,
          table: ({ children }) => (
            <div className="my-3 overflow-x-auto">
              <table className="text-sm border-collapse mx-auto">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-slate-200 bg-slate-50 px-3 py-1.5 font-bold text-slate-800 text-center">{children}</th>
          ),
          td: ({ children }) => <td className="border border-slate-200 px-3 py-1.5 text-center">{children}</td>,
        }}
      >
        {withSubQuestionBreaks(children)}
      </ReactMarkdown>
    </div>
  );
}
