import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold tracking-tight text-white mb-2">Puneeth Rama Pavan</h3>
            <p className="text-zinc-400 text-sm max-w-sm">
              AI • Computer Vision • Full Stack Developer building intelligent and immersive web experiences.
            </p>
          </div>
          
          <div className="flex gap-4">
            <Link
              href="https://github.com/kattapuneeth14-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
            <GithubIcon size={20} />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
            <LinkedinIcon size={20} />
            </Link>
            <Link
              href="mailto:contact@example.com"
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <Mail size={20} />
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Katta Puneeth Rama Pavan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
