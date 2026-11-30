import PageTransition from "../components/PageTransition";
import data from "../data/skills";

const SkillsContent = () => (
  <div className="grid gap-4 md:grid-cols-2">
    {data.map((category) => (
      <article
        key={category.id}
        className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:border-indigo-500/25"
      >
        <div className="flex items-center gap-3">
          <span className={`text-lg ${category.textAccent}`}>
            <i className={category.icon} />
          </span>
          <div>
            <h2 className="text-base font-semibold text-white">{category.title}</h2>
            <p className="mt-0.5 text-xs text-neutral-500">{category.badge}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {category.logos.map((technology) => (
            <span
              key={technology.label}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-950/30 px-3 py-2 text-xs font-medium text-neutral-300"
            >
              <i className={technology.class} />
              {technology.label}
            </span>
          ))}
        </div>
      </article>
    ))}
  </div>
);

const Skills = ({ embedded = false }) => {
  const content = (
    <section
      className={`relative w-full ${
        embedded
          ? "border-t border-neutral-800/70 py-16"
          : "mx-auto max-w-6xl px-4 py-8 sm:py-12"
      }`}
    >
      <div className="mb-9">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Technical skills
        </p>
        <h1
          className={`mt-3 font-bold leading-tight text-white ${
            embedded ? "text-3xl sm:text-4xl" : "text-4xl sm:text-6xl"
          }`}
        >
          Tools & technologies I know
        </h1>
      </div>

      <SkillsContent />
    </section>
  );

  return embedded ? content : <PageTransition>{content}</PageTransition>;
};

export default Skills;
