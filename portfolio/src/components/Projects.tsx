"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";
import clsx from "clsx";

const projects = [
  {
    title: "Project Alpha",
    description: "A full-stack e-commerce platform with real-time inventory management.",
    tech: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
    github: "#",
    live: "#",
    colSpan: "md:col-span-2",
    color: "bg-blue-500/10",
  },
  {
    title: "AI Image Generator",
    description: "Leveraged Stable Diffusion models to create a web-based image generation tool.",
    tech: ["React", "Python", "FastAPI", "HuggingFace"],
    github: "#",
    live: "#",
    colSpan: "md:col-span-1",
    color: "bg-purple-500/10",
  },
  {
    title: "Data Viz Dashboard",
    description: "Interactive dashboard for visualizing complex datasets with D3.js and React.",
    tech: ["React", "D3.js", "Node.js", "Express"],
    github: "#",
    live: "#",
    colSpan: "md:col-span-1",
    color: "bg-green-500/10",
  },
  {
    title: "Blockchain Voting App",
    description: "Secure, decentralized voting system built on Ethereum smart contracts.",
    tech: ["Solidity", "Ethers.js", "React", "Hardhat"],
    github: "#",
    live: "#",
    colSpan: "md:col-span-2",
    color: "bg-orange-500/10",
  },
];

export const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="relative min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary">02.</span> Selected Works
          </h2>
          <div className="w-full h-[1px] bg-border max-w-md" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className={clsx(
                "relative group overflow-hidden glass-panel rounded-3xl p-8 flex flex-col justify-between interactive",
                project.colSpan,
                hoveredProject === index ? "border-primary/50" : "border-border/50"
              )}
            >
              <div
                className={clsx(
                  "absolute inset-0 transition-opacity duration-500 z-0",
                  project.color,
                  hoveredProject === index ? "opacity-100" : "opacity-0"
                )}
              />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-8">
                  <div className="p-3 bg-background/50 rounded-xl glass">
                    <Code2 className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} className="text-secondary hover:text-primary transition-colors">
                      <Github className="w-6 h-6" />
                    </a>
                    <a href={project.live} className="text-secondary hover:text-primary transition-colors">
                      <ExternalLink className="w-6 h-6" />
                    </a>
                  </div>
                </div>

                <div className="mt-auto">
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-secondary mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-mono text-accent">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Hover Preview Overlay */}
              <motion.div
                initial={false}
                animate={{
                  opacity: hoveredProject === index ? 0.05 : 0,
                  scale: hoveredProject === index ? 1.05 : 1,
                }}
                className="absolute inset-0 z-0 bg-foreground pointer-events-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
