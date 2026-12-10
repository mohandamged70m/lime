import ScrollStack from "@/components/scroll-stack";
import type { Project } from "@/lib/content";

/** The real Projects slide: database projects rendered as a scroll-linked stack of cards. */
export function Projects({ projects, contained = false }: { projects: Project[]; contained?: boolean }) {
  const items = projects.map((project) => (
    <article key={project.title} dir="ltr" className="grid h-full grid-rows-[auto_1fr] text-left text-[#0c0a09]">
      <header className="z-20 flex items-start justify-end gap-6 border-b border-[#0c0a09]/15 pb-4">
        <p className="m-0 text-lg font-semibold tracking-[-0.02em] text-[#0c0a09]/75">
          {project.tags[0] || "Selected work"}
        </p>
        {project.sample ? (
          <span className="rounded-full border border-[#0c0a09]/25 px-2.5 py-1 text-xs font-semibold text-[#0c0a09]/65">
            Sample
          </span>
        ) : null}
      </header>

      <div className="grid min-h-0 grid-cols-[minmax(0,1fr)_42%] items-center gap-8 pt-5 max-md:grid-cols-1 max-md:grid-rows-[auto_minmax(0,1fr)] max-md:gap-4">
        <div className="flex min-h-0 flex-col justify-between text-left">
          <div>
            <h2 className="mr-auto m-0 max-w-[11ch] text-[clamp(2.5rem,4.2vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.045em]">
              {project.title}
            </h2>
            <p className="mr-auto mt-4 max-w-[34rem] text-[clamp(0.95rem,1.15vw,1.12rem)] leading-[1.55] text-[#0c0a09]/65">
              {project.summary}
            </p>
          </div>

          <ul className="m-0 flex flex-wrap justify-start gap-2 pt-4" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="list-none rounded-full border border-[#0c0a09]/20 px-3 py-1.5 text-xs font-semibold text-[#0c0a09]/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] w-full max-h-[300px] self-center overflow-hidden rounded-[14px] border border-[#0c0a09]/15 bg-[#e8ecd9] shadow-[0_18px_38px_-24px_rgba(12,10,9,0.2)] max-md:order-first max-md:aspect-[16/9]">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={`Preview of ${project.title}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center px-6 text-center text-sm font-semibold text-[#0c0a09]/45">
              Preview
            </div>
          )}
        </div>
      </div>
    </article>
  ));

  return (
    <ScrollStack
      items={items}
      contained={contained}
      theme="accent"
      showIndex
      indexSide="left"
      topOffset={20}
      stackOffset={14}
      scaleStep={0.018}
      dimStep={0.08}
      className="font-[var(--font)]"
    />
  );
}
