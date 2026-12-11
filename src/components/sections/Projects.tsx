import ScrollStack from "@/components/scroll-stack";
import type { Project } from "@/lib/content";
import { UI, type Locale } from "@/lib/i18n";

/** The real Projects slide: database projects rendered as a scroll-linked stack of cards. */
export function Projects({
  projects,
  contained = false,
  locale = "en",
}: {
  projects: Project[];
  contained?: boolean;
  locale?: Locale;
}) {
  const t = UI[locale];
  const arabic = locale === "ar";
  const items = projects.map((project) => (
    <article key={project.title} dir={arabic ? "rtl" : "ltr"} className="grid h-full text-start text-[#0c0a09]">
      <div className="grid min-h-0 grid-cols-[minmax(0,1fr)_42%] items-center gap-8 max-md:grid-cols-1 max-md:grid-rows-[auto_minmax(0,1fr)] max-md:gap-4">
        <div className="flex min-h-0 flex-col justify-between text-start max-md:justify-start max-md:pt-14">
          <div>
            {/* Arabic letters join: no negative tracking, and a line-height the tall glyphs fit in. */}
            <h2
              className={`me-auto m-0 max-w-[11ch] text-[clamp(2.5rem,4.2vw,4.6rem)] font-bold ${
                arabic ? "leading-[1.15] tracking-normal" : "leading-[0.92] tracking-[-0.045em]"
              }`}
            >
              {project.title}
            </h2>
            <p className="me-auto mt-4 max-w-[34rem] text-[clamp(0.95rem,1.15vw,1.12rem)] leading-[1.55] text-[#0c0a09]/65">
              {project.summary}
            </p>
          </div>

          <ul className="m-0 flex flex-wrap justify-start gap-2 pt-4" aria-label={t.projects.technologies}>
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

        <div className="relative flex min-h-0 aspect-[4/3] w-full max-h-[300px] self-center flex-col overflow-hidden rounded-[14px] border border-[#0c0a09]/15 bg-[#e8ecd9] shadow-[0_18px_38px_-24px_rgba(12,10,9,0.2)] max-md:aspect-auto max-md:h-full max-md:max-h-none max-md:min-h-[150px] max-md:self-stretch">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={t.projects.previewAlt(project.title)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center px-6 text-center text-sm font-semibold text-[#0c0a09]/45">
              {t.projects.preview}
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
      indexSide={arabic ? "right" : "left"}
      topOffset={20}
      stackOffset={14}
      scaleStep={0.018}
      dimStep={0.08}
      className="font-[var(--font)]"
    />
  );
}
