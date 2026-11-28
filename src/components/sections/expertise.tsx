"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Server, Database, Cloud, Code2, Award, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { expertiseCategories, certifications, trainings } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  server: Server,
  database: Database,
  cloud: Cloud,
  code: Code2,
};

export function Expertise() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expertise" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-20 blur transition duration-500" />
                <div className="relative p-6 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-500 h-full">
                  <div className="mb-4 p-3 rounded-xl bg-cyan-500/10 w-fit group-hover:bg-cyan-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-4">
                    {category.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10 text-white/60 group-hover:text-white/80 group-hover:border-cyan-500/30 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Certification <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">& Training</span>
            </h3>
            <div className="mt-4 h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto" />
            <p className="mt-4 text-sm sm:text-base text-white/40 max-w-2xl mx-auto">
              Selected credentials and technical training that support backend development, security, and integration work.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="group relative"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-20 blur transition duration-500" />
            <div className="relative rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-500 p-6 sm:p-8">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-3 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                      <Award className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">Certifications</h4>
                      <p className="text-sm text-white/40">{certifications.length} items</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {certifications.map((item) => {
                      const [label, year] = item.split(" |").map((part) => part.trim());

                      return (
                        <div
                          key={item}
                          className="flex items-start justify-between gap-4 rounded-xl bg-black/20 border border-white/10 px-4 py-3"
                        >
                          <div className="flex gap-3 min-w-0">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-cyan-400 flex-shrink-0" />
                            <p className="text-sm text-white/70 leading-relaxed">{label}</p>
                          </div>
                          <Badge variant="cyan" className="shrink-0">
                            {year}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-3 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                      <GraduationCap className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">Training</h4>
                      <p className="text-sm text-white/40">{trainings.length} items</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {trainings.map((item) => {
                      const [label, year] = item.split(" |").map((part) => part.trim());

                      return (
                        <div
                          key={item}
                          className="flex items-start justify-between gap-4 rounded-xl bg-black/20 border border-white/10 px-4 py-3"
                        >
                          <div className="flex gap-3 min-w-0">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-cyan-400 flex-shrink-0" />
                            <p className="text-sm text-white/70 leading-relaxed">{label}</p>
                          </div>
                          <Badge variant="cyan" className="shrink-0">
                            {year}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
