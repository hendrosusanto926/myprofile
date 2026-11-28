"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { aboutStats } from "@/data";

const highlights = [
  "Backend Engineering",
  "Banking Technology",
  "Enterprise Integration",
  "Digital Platforms",
  "System Reliability & Performance",
  "AI Innovation & Automation"
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10"
          >
            <h3 className="text-xl font-semibold text-white mb-4">
              Professional Summary
              </h3>
              <p className="text-white/60 leading-relaxed">
                Application Developer with 5 years of experience in enterprise application development, banking systems, and system integration. Experienced in developing and maintaining business applications using Java (J2SE/J2EE), Spring Framework, Spring MVC, Struts2, JSP/Servlet, and RESTful APIs.
                Worked on various enterprise and banking solutions, including Internet Banking, Omnichannel platforms, payment services, and Managed File Transfer (MFT). Skilled in application development, database integration, system implementation, deployment, and production troubleshooting across Windows and Linux environments.
                Also experienced in exploring modern technologies such as HashiCorp Vault, secrets management, PKI, Docker, and Kubernetes, with a strong interest in continuous learning, automation, and building reliable enterprise solutions.
              </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {aboutStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="p-6 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-300 group"
                >
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 text-sm text-white/40">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="p-8 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">
                Key Focus Areas
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-white/60"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
