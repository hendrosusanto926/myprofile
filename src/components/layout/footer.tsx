import { GitBranch, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/linkedin-icon";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Hendro Susanto
            </span>
            <p className="mt-1 text-sm text-white/40">
              Application Developer & AI Enthusiast
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:hendrosusanto926@gmail.com"
              className="p-2 rounded-full text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
              <a
                href="https://www.linkedin.com/in/hendro-susanto-5b70b5192/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href="https://github.com/hendrosusanto926"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-white/40 hover:text-cyan-400 hover:bg-white/5 transition-all duration-300"
                aria-label="GitHub"
              >
                <GitBranch size={18} />
              </a>
          </div>

          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Hendro Susanto. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
