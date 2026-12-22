import { Fragment } from "react";
import type { BlogBlock } from "@/data/blogs";

type FlowDiagramProps = {
  block: Extract<BlogBlock, { kind: "flow" }>;
};

export function FlowDiagram({ block }: FlowDiagramProps) {
  return (
    <figure className="my-8 border border-stone-950 bg-white dark:border-[#333333] dark:bg-[#242424] 2xl:my-10">
      <p className="border-b border-stone-950 px-4 py-3 font-serif text-sm font-semibold text-stone-950 dark:border-[#333333] dark:text-white 2xl:px-5 2xl:text-base">
        {block.title}
      </p>
      <ol className="flex flex-col gap-2 p-4 md:flex-row md:items-stretch 2xl:p-5">
        {block.stages.map((stage, index) => (
          <Fragment key={stage.label}>
            {index > 0 && (
              <li
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center font-mono text-stone-500 dark:text-[#a0a0a0]"
              >
                <span className="rotate-90 md:rotate-0">→</span>
              </li>
            )}
            <li className="flex min-w-0 flex-1 flex-col">
              <p className="mb-2 text-xs font-semibold text-stone-500 dark:text-[#a0a0a0]">
                {stage.label}
              </p>
              <ul className="flex flex-1 flex-col justify-center gap-2">
                {stage.nodes.map((node) => (
                  <li
                    className="border border-stone-300 bg-stone-100 px-3 py-2 dark:border-[#444444] dark:bg-[#1a1a1a]"
                    key={node.title}
                  >
                    <span className="block text-sm font-semibold leading-snug text-stone-950 [overflow-wrap:anywhere] dark:text-white">
                      {node.title}
                    </span>
                    {node.detail && (
                      <span className="mt-1 block text-xs leading-relaxed text-stone-600 dark:text-[#a0a0a0]">
                        {node.detail}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          </Fragment>
        ))}
      </ol>
      {block.caption && (
        <figcaption className="border-t border-stone-300 px-4 py-3 text-sm leading-relaxed text-stone-600 dark:border-[#333333] dark:text-[#a0a0a0] 2xl:px-5">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}
