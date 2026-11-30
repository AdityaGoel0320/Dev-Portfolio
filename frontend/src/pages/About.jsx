import { ArrowRight, Bot, Braces, Cloud, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import Skills from "./Skills";

const education = [
  {
    institution: "Maharaja Agrasen Institute of Technology",
    degree: "B.Tech in Computer Science",
    year: "2021 - 2025",
    image: "/images/mait.png",
    description:
      "Built a strong foundation in software engineering, data structures, databases, cloud computing, and full-stack development.",
  },
  {
    institution: "Maharaja Agrasen Adarsh Public School",
    degree: "Senior Secondary Education",
    year: "2016 - 2020",
    image: "/images/maaps.png",
    description:
      "Developed core problem-solving skills through mathematics, science, and computer applications.",
  },
];

const strengths = [
  {
    icon: Braces,
    title: "Product Engineering",
    text: "I turn business requirements into responsive, maintainable full-stack products using React, Node.js, TypeScript, and modern API design.",
  },
  {
    icon: Bot,
    title: "Applied AI",
    text: "I build practical AI workflows, predictive models, automation, and data-driven features that solve real user and business problems.",
  },
  {
    icon: Cloud,
    title: "Cloud & Architecture",
    text: "I design reliable services, event-driven workflows, and cloud deployments with AWS, Kafka, CI/CD, and production monitoring in mind.",
  },
  {
    icon: ShieldCheck,
    title: "Quality at Scale",
    text: "I focus on security, testing, observability, performance, and clean architecture so products remain dependable as they grow.",
  },
];

const About = () => {
  return (
    <PageTransition>
      <main className="relative mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
        <div className="pointer-events-none absolute -top-16 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-[100px]" />

        <section className="relative grid items-center gap-10 border-b border-neutral-800/70 pb-16 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/[0.07] px-3 py-1.5 text-xs font-semibold text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              Software Engineer · Full Stack · AI
            </div>

            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              I engineer intelligent products that are{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                useful, scalable, and easy to trust.
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-400 sm:text-lg">
              I&apos;m Aditya Goel, a software engineer focused on full-stack development,
              AI-powered systems, cloud architecture, and high-quality user experiences. I
              combine strong engineering fundamentals with product thinking to take ideas
              from concept to reliable production software.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <NavLink
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-3 text-sm font-semibold text-[#ffffff] transition-colors hover:bg-[#4338ca]"
              >
                Explore my work
                <ArrowRight className="h-4 w-4" />
              </NavLink>
              <NavLink
                to="/experience"
                className="inline-flex items-center justify-center rounded-xl border border-neutral-700 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View experience
              </NavLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["2+", "Years building software"],
              ["10+", "Production technologies"],
              ["4", "Core engineering domains"],
              ["100%", "Product-focused mindset"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm"
              >
                <p className="text-3xl font-bold text-white">{value}</p>
                <p className="mt-2 text-xs leading-5 text-neutral-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              How I work
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Engineering beyond the interface
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-400">
              I connect user experience, application logic, infrastructure, and quality
              practices into one coherent delivery approach.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {strengths.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:border-indigo-500/25 hover:bg-indigo-500/[0.035]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-400">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <Skills embedded />

        <section className="border-t border-neutral-800/70 py-16">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-semibold text-purple-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              Education Journey
            </div>
            <h2 className="mt-5 text-3xl font-bold text-white sm:text-5xl">Learning & Growth</h2>
            <p className="mt-3 max-w-xl text-sm text-neutral-400 md:text-base">
              My academic journey that shaped my technical skills and problem-solving mindset.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />
            <div className="space-y-10">
              {education.map((item, index) => (
                <div key={item.institution} className="relative pl-14 sm:pl-20">
                  <div className="absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-neutral-900/80 text-sm font-mono font-bold text-indigo-400 shadow-lg backdrop-blur-md">
                    0{index + 1}
                  </div>

                  <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/20">
                    <div className="grid md:grid-cols-[280px_1fr]">
                      <div className="relative min-h-[180px] overflow-hidden border-b border-white/10 md:border-b-0 md:border-r">
                        <img
                          src={item.image}
                          alt={item.institution}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#f1f3f2]/20 to-transparent" />
                      </div>

                      <div className="p-6 sm:p-8">
                        <span className="inline-flex rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                          {item.year}
                        </span>
                        <h3 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium uppercase tracking-wider text-purple-400">
                          {item.degree}
                        </p>
                        <p className="mt-4 text-sm leading-6 text-neutral-400 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default About;
