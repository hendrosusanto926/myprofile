"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Download, Mail, ChevronDown, Code2, Database, Cloud, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { heroStats, siteConfig } from "@/data";

const floatingIcons = [
  { Icon: Code2, delay: 0, x: -200, y: -100 },
  { Icon: Database, delay: 1, x: 220, y: -80 },
  { Icon: Cloud, delay: 2, x: -180, y: 120 },
  { Icon: Layers, delay: 0.5, x: 200, y: 100 },
];

export function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 pt-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse-glow" />
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight"
            >
              <span className="text-white">{siteConfig.name}</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {siteConfig.title}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/60 max-w-2xl leading-relaxed"
            >
              {siteConfig.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-base text-white/40 max-w-2xl leading-relaxed"
            >
              Application Developer with 5 years of experience in enterprise application development, banking systems, and system integration. Strong expertise in Java (J2SE/J2EE), Spring Framework, Spring MVC, Struts2, JSP/Servlet, and RESTful API development, with hands-on experience in developing and maintaining business-critical applications across banking, financial services, and enterprise environments.
Experienced in internet banking, omnichannel platforms, payment systems, database management, and enterprise middleware integration. Skilled in application development, Axway SecureTransport MFT implementation and maintenance, application deployment, and production troubleshooting. Also experienced in exploring modern security and infrastructure technologies, including HashiCorp Vault, Docker, Kubernetes, secrets management, and PKI/certificate lifecycle management.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" asChild>
                <a href="/CV_Hendro_Susanto.pdf" download>
                  <Download size={18} />
                  Download Resume
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href="#contact">
                  <Mail size={18} />
                  Contact Me
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-8 sm:gap-12 pt-4"
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs sm:text-sm text-white/40 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 animate-spin-slow blur-3xl opacity-30" />
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-600/20 animate-pulse-glow" />
              <div className="relative rounded-full p-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600">
                <div className="rounded-full overflow-hidden border-4 border-black">
                  <Image
                    src="/hendro.jpg"
                    alt="Hendro Susanto"
                    width={500}
                    height={500}
                    priority
                    className="object-cover w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
                  />
                </div>
              </div>

              {floatingIcons.map(({ Icon, delay, x, y }) => (
                <motion.div
                  key={`${x}-${y}`}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + delay * 0.2 }}
                  className="absolute top-1/2 left-1/2"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut" }}
                    className="p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                  >
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
