"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal as TerminalIcon } from "lucide-react";

export const EasterEgg = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<{ type: "input" | "output"; text: string }[]>([
    { type: "output", text: "Welcome to the hidden terminal! Type 'help' to see available commands." },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K to open terminal
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }

      // Escape to close
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newOutput = [...output, { type: "input" as const, text: input }];
    const cmd = input.trim().toLowerCase();

    switch (cmd) {
      case "help":
        newOutput.push({ type: "output", text: "Available commands: help, about, skills, clear, exit, sudo rm -rf /" });
        break;
      case "about":
        newOutput.push({ type: "output", text: "Jane Doe - B.Tech CS Student & Full Stack Developer." });
        break;
      case "skills":
        newOutput.push({ type: "output", text: "React, Next.js, Tailwind CSS, TypeScript, Node.js" });
        break;
      case "clear":
        setOutput([]);
        setInput("");
        return;
      case "exit":
        setIsOpen(false);
        break;
      case "sudo rm -rf /":
        newOutput.push({ type: "output", text: "Nice try! I won't delete my own portfolio 😉" });
        break;
      default:
        newOutput.push({ type: "output", text: `Command not found: ${cmd}` });
    }

    setOutput(newOutput);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-x-4 bottom-24 md:left-1/2 md:-translate-x-1/2 md:w-[600px] z-50 glass-panel border-border shadow-2xl rounded-xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-2 bg-foreground/5 border-b border-border">
              <div className="flex items-center gap-2 text-secondary">
                <TerminalIcon className="w-4 h-4" />
                <span className="text-sm font-mono font-medium">Terminal - bash</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-secondary hover:text-foreground transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-[300px] overflow-y-auto font-mono text-sm no-scrollbar">
              <div className="space-y-2 mb-4">
                {output.map((line, i) => (
                  <div key={i} className="flex gap-2">
                    {line.type === "input" ? (
                      <>
                        <span className="text-accent">visitor@portfolio:~$</span>
                        <span className="text-foreground">{line.text}</span>
                      </>
                    ) : (
                      <span className="text-secondary whitespace-pre-wrap">{line.text}</span>
                    )}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <form onSubmit={handleCommand} className="flex gap-2 mt-2">
                <span className="text-accent">visitor@portfolio:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-foreground"
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Helper tooltip showing shortcut */}
      <div className="fixed bottom-4 right-4 z-40 hidden md:block">
        <motion.div
          initial={{ opacity: 0.5 }}
          whileHover={{ opacity: 1 }}
          className="text-xs text-secondary font-mono flex items-center gap-1 cursor-help"
          onClick={() => setIsOpen(true)}
        >
          <kbd className="px-1.5 py-0.5 rounded bg-foreground/10 border border-border">⌘</kbd>
          <span>+</span>
          <kbd className="px-1.5 py-0.5 rounded bg-foreground/10 border border-border">K</kbd>
        </motion.div>
      </div>
    </>
  );
};
