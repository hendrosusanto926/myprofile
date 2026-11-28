"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, GitBranch, MessageCircle, Check, Copy } from "lucide-react";
import { contactInfo } from "@/data";
import { LinkedInIcon } from "@/components/ui/linkedin-icon";

const iconMap: Record<string, React.ElementType> = {
  mail: Mail,
  linkedin: LinkedInIcon,
  github: GitBranch,
  "message-circle": MessageCircle,
};

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Great Together
            </span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto" />
          <p className="mt-6 text-lg text-white/40 max-w-2xl mx-auto">
            Have a question about my experience or interested in working together?
            Reach out through any of the channels below.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contactInfo.map((info, index) => {
            const Icon = iconMap[info.icon] || Mail;
            return (
              <motion.div
                key={info.type}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-20 blur transition duration-500" />
                <div className="relative p-6 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-500 h-full flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>

                  <h3 className="text-sm font-semibold text-white mb-1">
                    {info.label}
                  </h3>
                  <p className="text-xs text-white/40 mb-4 break-all">{info.value}</p>

                  <div className="flex gap-2 mt-auto">
                    <button
                      onClick={() => handleCopy(info.value, index)}
                      className="p-2 rounded-lg text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all"
                      aria-label={`Copy ${info.label}`}
                    >
                      {copiedIndex === index ? (
                        <Check size={14} className="text-green-400" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                    <a
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all"
                      aria-label={`Open ${info.label}`}
                    >
                      <Icon size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
