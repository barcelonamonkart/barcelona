import Link from "next/link";
import type { ReactNode } from "react";

// Renders blog text written as a list of strings:
//   "## Heading", "### Subheading", "- list item", anything else = paragraph.
//   "| cell | cell" table rows (the first row is the header),
//   **bold** and [link text](/path/) work inside text and table cells.
// Under a "## FAQ" (or "## Frequently asked questions") heading, each "### question" and its answer become an
// accordion item.

const withMarkup = (text: string): ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-[#111]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <Link
        key={index}
        href={link[2]}
        className="text-amber-700 underline underline-offset-4 hover:text-amber-500"
      >
        {link[1]}
      </Link>
    ) : (
      part
    );
  });

const Table = ({ rows }: { rows: string[][] }) => {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left text-base">
        <thead>
          <tr className="border-b-2 border-gray-900">
            {head.map((cell) => (
              <th key={cell} className="py-3 pr-6 font-semibold text-[#111]">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row) => (
            <tr key={row[0]} className="border-b border-gray-200 align-top">
              {row.map((cell, index) => (
                <td key={index} className="py-3 pr-6">
                  {withMarkup(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

type Faq = { question: string; answer: string[] };

// Native <details>: works without JavaScript and the answers stay in the page
// for search engines. The shared name keeps one question open at a time.
const Accordion = ({ faqs }: { faqs: Faq[] }) => (
  <div className="border-t border-gray-200">
    {faqs.map(({ question, answer }) => (
      <details
        key={question}
        name="blog-faq"
        className="faq-item group border-b border-gray-200"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
          <h3 className="font-serif text-xl leading-snug text-[#111] transition-colors group-hover:text-amber-600 md:text-2xl">
            {question}
          </h3>
          <span
            aria-hidden="true"
            className="shrink-0 text-3xl font-light leading-none text-amber-600 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
          >
            +
          </span>
        </summary>
        <div className="space-y-4 pb-6 pr-10">
          {answer.map((paragraph) => (
            <p key={paragraph}>{withMarkup(paragraph)}</p>
          ))}
        </div>
      </details>
    ))}
  </div>
);

export default function BlogBlocks({ blocks }: { blocks: string[] }) {
  const output: ReactNode[] = [];
  let items: string[] = [];
  let faqs: Faq[] | null = null; // set while inside the FAQ section

  const flushFaqs = (key: number) => {
    if (faqs?.length) output.push(<Accordion key={`faq-${key}`} faqs={faqs} />);
    faqs = null;
  };

  let rows: string[][] = [];
  const flushTable = (key: number) => {
    if (rows.length) output.push(<Table key={`table-${key}`} rows={rows} />);
    rows = [];
  };

  const flushList = (key: number) => {
    if (!items.length) return;
    output.push(
      <ul key={`list-${key}`} className="list-disc space-y-3 pl-6">
        {items.map((item) => (
          <li key={item}>{withMarkup(item)}</li>
        ))}
      </ul>,
    );
    items = [];
  };

  blocks.forEach((block, index) => {
    if (block.startsWith("## ")) {
      flushFaqs(index);
    } else if (faqs) {
      if (block.startsWith("### ")) {
        faqs.push({ question: block.slice(4), answer: [] });
      } else {
        faqs.at(-1)?.answer.push(block);
      }
      return;
    }
    if (block.startsWith("| ")) {
      flushList(index);
      rows.push(block.slice(2).split(" | "));
      return;
    }
    flushTable(index);
    if (block.startsWith("- ")) {
      items.push(block.slice(2));
      return;
    }
    flushList(index);
    if (block.startsWith("### ")) {
      output.push(
        <h3 key={index} className="font-serif text-2xl leading-snug text-[#111]">
          {block.slice(4)}
        </h3>,
      );
    } else if (block.startsWith("## ")) {
      output.push(
        <h2
          key={index}
          className="pt-4 font-serif text-3xl leading-snug text-[#111] md:text-4xl"
        >
          {block.slice(3)}
        </h2>,
      );
      if (/^## (FAQ|Frequently asked)/i.test(block)) faqs = [];
    } else {
      output.push(<p key={index}>{withMarkup(block)}</p>);
    }
  });
  flushList(blocks.length);
  flushTable(blocks.length);
  flushFaqs(blocks.length);

  return <>{output}</>;
}
