"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, FileText, Briefcase, Code, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { experiences } from "@/data";

export function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const allSkills = [...new Set(experiences.flatMap((exp) => exp.technologies))];

  return (
    <section id="resume" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Resume
            </span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-8 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/5">
              <div className="p-3 rounded-xl bg-cyan-500/10">
                <FileText className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">Download Resume</h3>
                <p className="text-sm text-white/40">PDF format - Updated 2026</p>
              </div>
              <Button asChild>
                <a href="/resume.pdf" download>
                  <Download size={16} />
                  Download
                </a>
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Career Summary
                  </h4>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">
                  Results-driven Application Developer with extensive experience in enterprise
                  banking technology. Proven track record of delivering scalable internet
                  banking platforms, omnichannel solutions, and high-performance backend
                  systems. Skilled in Java, Spring Boot, and enterprise architecture.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Code className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Key Skills
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-sm bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Experience Highlights
                  </h4>
                </div>
                <ul className="space-y-3">
                  {experiences.slice(0, 3).map((exp) => (
                    <li key={exp.id} className="flex gap-3 text-sm">
                      <span className="text-cyan-400 mt-1.5 h-1.5 w-1.5 rounded-full bg-current flex-shrink-0" />
                      <div>
                        <span className="text-white">{exp.position}</span>
                        <span className="text-white/40">
                          {" "}
                          &mdash; {exp.company},{" "}
                        </span>
                        <span className="text-white/30">{exp.period}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button size="lg" asChild>
              <a href="/resume.pdf" download>
                <Download size={18} />
                Download Full Resume (PDF)
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
