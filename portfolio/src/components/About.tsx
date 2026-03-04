"use client";
import React from "react";
import { motion } from "framer-motion";

const skills = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js",
  "Python", "C++", "Framer Motion", "Git", "PostgreSQL"
];

const timeline = [
  {
    year: "2024",
    title: "Senior Year, B.Tech CS",
    description: "Focusing on Full-Stack Development and Cloud Computing. Leading the university tech club.",
  },
  {
    year: "2023",
    title: "SDE Intern",
    description: "Built scalable web applications using React and Node.js. Improved performance by 30%.",
  },
  {
    year: "2022",
    title: "Hackathon Winner",
    description: "Won 1st place in the national hackathon with an AI-powered accessibility tool.",
  },
  {
    year: "2021",
    title: "Started B.Tech",
    description: "Began my journey in Computer Science, discovering a passion for web technologies.",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary">01.</span> About Me
          </h2>
          <div className="w-full h-[1px] bg-border max-w-md" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {/* Main Bio Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 md:row-span-2 glass-panel rounded-3xl p-8 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">The Journey</h3>
            <p className="text-secondary leading-relaxed mb-4">
              Hello! I&apos;m a passionate developer who loves creating things that live on the internet. My interest in web development started back in high school when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about coding!
            </p>
            <p className="text-secondary leading-relaxed">
              Fast-forward to today, and I&apos;ve had the privilege of studying Computer Science at a top university, interning at an amazing agency, and building accessible, inclusive products and digital experiences.
            </p>
          </motion.div>

          {/* Skills Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel rounded-3xl p-8 flex flex-col"
          >
            <h3 className="text-xl font-bold text-foreground mb-6">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-3 py-1.5 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Timeline Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3 glass-panel rounded-3xl p-8"
          >
            <h3 className="text-xl font-bold text-foreground mb-8">Experience</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="relative pl-6 border-l border-border"
                >
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1.5 ring-4 ring-background" />
                  <span className="text-sm font-mono text-accent mb-2 block">{item.year}</span>
                  <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-secondary">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
