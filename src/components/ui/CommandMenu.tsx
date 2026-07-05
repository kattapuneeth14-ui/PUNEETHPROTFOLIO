"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Home, Briefcase, User, Mail, Download, Search } from "lucide-react";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // Toggle the menu when ⌘K is pressed
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <Command 
        className="relative z-10 w-full max-w-[640px] bg-zinc-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center border-b border-white/10 px-3">
          <Search className="w-5 h-5 text-zinc-400 mr-2 shrink-0" />
          <Command.Input 
            autoFocus
            className="w-full bg-transparent text-white placeholder-zinc-500 h-12 outline-none border-none focus:ring-0 text-sm"
            placeholder="Type a command or search..." 
          />
        </div>

        <Command.List className="max-h-[300px] overflow-y-auto p-2">
          <Command.Empty className="py-6 text-center text-sm text-zinc-400">
            No results found.
          </Command.Empty>

          <Command.Group heading="Navigation" className="px-2 py-1 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
            <Command.Item
              onSelect={() => runCommand(() => router.push("/"))}
              className="flex items-center gap-2 px-2 py-3 rounded-md text-sm text-zinc-200 cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors"
            >
              <Home className="w-4 h-4 text-zinc-400" />
              Home
            </Command.Item>
            <Command.Item
              onSelect={() => runCommand(() => router.push("/projects"))}
              className="flex items-center gap-2 px-2 py-3 rounded-md text-sm text-zinc-200 cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors"
            >
              <Briefcase className="w-4 h-4 text-zinc-400" />
              Projects
            </Command.Item>
            <Command.Item
              onSelect={() => runCommand(() => router.push("/about"))}
              className="flex items-center gap-2 px-2 py-3 rounded-md text-sm text-zinc-200 cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors"
            >
              <User className="w-4 h-4 text-zinc-400" />
              About
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Actions" className="px-2 py-1 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1 mt-2">
            <Command.Item
              onSelect={() => runCommand(() => {
                navigator.clipboard.writeText("kattapuneeth14@gmail.com");
                alert("Email copied to clipboard!");
              })}
              className="flex items-center gap-2 px-2 py-3 rounded-md text-sm text-zinc-200 cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors"
            >
              <Mail className="w-4 h-4 text-zinc-400" />
              Copy Email
            </Command.Item>
            <Command.Item
              onSelect={() => runCommand(() => {
                window.open("/resume.pdf", "_blank");
              })}
              className="flex items-center gap-2 px-2 py-3 rounded-md text-sm text-zinc-200 cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors"
            >
              <Download className="w-4 h-4 text-zinc-400" />
              Download Resume
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
      
      <style jsx global>{`
        [cmdk-group-heading] {
          padding: 8px 8px 4px 8px;
          color: #71717a;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
}
