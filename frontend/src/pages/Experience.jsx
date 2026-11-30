import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { data } from "../data/experience";

// =========================================================================
// CENTRAL EXPERIENCE DATA MATRIX (JSON SCHEMA)
// Easily scale up your profile! Add company logos, full addresses, and tags.
// =========================================================================
const EXPERIENCE_DATA_MATRIX = data ;
const SKILL_STYLES = [
  "border-[#efd0dc] bg-[#fdf1f6] text-[#922554]",
  "border-[#c9dfe9] bg-[#eef7fa] text-[#245f76]",
  "border-[#e8d9b8] bg-[#fbf6e8] text-[#77571c]",
];

const Experience = () => {
  const [filter, setFilter] = useState("all");
  const reducedMotion = useReducedMotion();

  const filteredExperiences = EXPERIENCE_DATA_MATRIX.filter((exp) => {
    if (filter === "all") return true;
    return exp.type === filter;
  });

  return (
    <PageTransition>
      <section className="w-full max-w-5xl mx-auto px-4 py-6 relative">

        {/* --- Top Header Deck --- */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-md font-semibold border rounded-full bg-white/5 border-white/10 backdrop-blur-md text-indigo-300 mb-5 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Experience
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
            Professional Experience & <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Deployment History.
            </span>
          </h1>

          <p className="mt-5 max-w-3xl text-sm md:text-base leading-relaxed text-neutral-400 font-light">
            A meticulous ledger of core deployments and infrastructure optimization. Filter components by operation type to evaluate individual codebase contributions.
          </p>
        </div>

        {/* --- Navigation Filter Command Deck --- */}
        <div className="flex flex-wrap items-center gap-2 mb-12 pb-4 border-b border-white/[0.06]">
          {[
            { id: "all", label: "All", count: EXPERIENCE_DATA_MATRIX.length },
            { id: "job", label: "Full-Time Roles", count: EXPERIENCE_DATA_MATRIX.filter(e => e.type === "job").length },
            { id: "internship", label: "Internships", count: EXPERIENCE_DATA_MATRIX.filter(e => e.type === "internship").length },
            // { id: "event", label: "Hackathons", count: EXPERIENCE_DATA_MATRIX.filter(e => e.type === "event").length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f46e5] ${filter === tab.id
                  ? "border-[#4f46e5] bg-[#4f46e5] text-[#ffffff]"
                  : "border-[#e0e7ff] bg-[#ffffff] text-neutral-300 hover:border-[#a5b4fc]"
                }`}
            >
              {tab.label}
              <span className={`rounded px-1.5 py-0.5 text-xs ${filter === tab.id ? "bg-[#ffffff]/20 text-[#ffffff]" : "bg-[#eef2ff] text-[#4338ca]"
                }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* --- Timeline Grid Array Container --- */}
        {/* --- Experience Timeline Stepper --- */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 h-full w-[1px] bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent pointer-events-none" />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredExperiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2 }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Step Number */}
                  <div
                    className="absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#ffffff] text-sm font-bold text-[#4f46e5] shadow-sm"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Card */}
                  <div className="group overflow-hidden rounded-lg border border-[#e0e7ff] bg-[#ffffff] shadow-[0_8px_24px_rgba(49,46,129,0.06)] transition-[border-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 hover:border-[#a5b4fc] hover:shadow-[0_14px_32px_rgba(67,56,202,0.12)]">
                    <div>
                      {/* Company Logo / Image */}
                      {/* Company Logo (Only for Full-Time Role) */}
                      {exp.type === "job" && (
                        <div className="px-6 pt-6 sm:px-8 sm:pt-8">
                          <div className="flex h-14 w-36 items-center justify-center rounded-lg border border-[#e0e7ff] bg-[#ffffff] px-4 py-2 transition-colors group-hover:border-[#a5b4fc]">
                            <img
                              src={exp.companyLogo}
                              alt={exp.company}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                          {/* Duration + Type */}
                          <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#efd0dc] bg-[#fdf1f6] px-2.5 py-1 text-xs font-semibold text-[#922554]"
                            >
                              <CalendarDays className="h-3.5 w-3.5" />
                              {exp.duration}
                            </span>

                            <span className="rounded-md border border-[#d4e4eb] bg-[#eef7fa] px-2.5 py-1 text-xs font-semibold text-[#245f76]">
                              {exp.type === "job" ? "Full-time" : "Internship"}
                            </span>
                          </div>

                          {/* Role */}
                          <h3 className="break-words text-xl font-bold leading-snug text-white transition-colors group-hover:text-indigo-300 sm:text-2xl">
                            {exp.role}
                          </h3>

                          {/* Company */}
                          <p className="mt-1 text-sm font-semibold text-purple-400">
                            {exp.company}
                          </p>

                          {/* Location */}
                          <div className="mt-3 flex items-start gap-2 text-xs text-neutral-500">
                            <MapPin className="h-4 w-4 shrink-0" />
                            <span>{exp.address}</span>
                          </div>

                          {/* Description */}
                          <p className="mt-5 text-sm font-medium leading-relaxed text-neutral-300 sm:text-base">
                            {exp.description}
                          </p>

                          {/* Contributions */}
                          <div className="mt-6">
                            <h4 className="mb-3 text-xs font-bold uppercase text-neutral-500">
                              Key Contributions
                            </h4>

                            <ul className="space-y-3">
                              {exp.bullets.map((bullet, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-neutral-400"
                                >
                                  <div
                                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-400"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="mt-8 border-t border-[#e0e7ff] pt-6">
                          <h4 className="mb-3 text-xs font-bold uppercase text-neutral-500">
                            Technologies Used
                          </h4>

                          <div className="flex flex-wrap gap-2">
                            {exp.skillsLearned.map((skill, i) => (
                              <span
                                key={skill}
                                className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 ${SKILL_STYLES[i % SKILL_STYLES.length]}`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Empty State */}
              {filteredExperiences.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ml-14 rounded-2xl border border-dashed border-white/10 p-10 text-center"
                >
                  <p className="text-neutral-500 text-sm">
                    No experience found for this category.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </section>
    </PageTransition>
  );
};

export default Experience;