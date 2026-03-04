"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const SCRAMBLE_CHARS = "!<>-_\\\\/[]{}—=+*^?#________";

const ScrambleText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  useEffect(() => {
    let iteration = 0;
    let interval: NodeJS.Timeout | null = null;

    if (isScrambling) {
      interval = setInterval(() => {
        setDisplayText((prev) =>
          prev
            .split("")
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              return SCRAMBLE_CHARS[
                Math.floor(Math.random() * SCRAMBLE_CHARS.length)
              ];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval!);
          setIsScrambling(false);
        }

        iteration += 1 / 3;
      }, 30);
    } else {
      setDisplayText(text);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isScrambling, text]);

  return (
    <span
      onMouseEnter={() => setIsScrambling(true)}
      className="inline-block cursor-pointer font-bold tracking-tighter interactive"
    >
      {displayText}
    </span>
  );
};

export const MagneticButton = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } =
      ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`interactive ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background mix-blend-multiply" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-8 flex flex-col justify-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-primary font-mono text-sm sm:text-base md:text-lg mb-4">
              Hi, my name is
            </h2>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold text-foreground mb-4">
              <ScrambleText text="Jane Doe" />
            </h1>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-bold text-secondary mb-6">
              I build things for the web.
            </h3>
            <p className="max-w-xl text-lg text-secondary leading-relaxed">
              I&apos;m a B.Tech CS student specializing in building exceptional digital
              experiences. Currently, I&apos;m focused on accessible, human-centered
              products using Next.js and Tailwind CSS.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <MagneticButton className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium tracking-wide hover:shadow-[0_0_20px_var(--primary)] transition-shadow">
              Check out my work!
            </MagneticButton>
            <MagneticButton className="px-8 py-4 bg-transparent text-foreground border border-border rounded-full font-medium tracking-wide hover:bg-foreground/5 transition-colors">
              Contact Me
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-4 hidden lg:flex items-center justify-center relative"
        >
          {/* Abstract 3D-like element */}
          <div className="relative w-64 h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-primary/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border-2 border-accent/30 rounded-full border-dashed"
            />
            <div className="absolute inset-8 glass rounded-full flex items-center justify-center">
              <span className="font-mono text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                CS
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
