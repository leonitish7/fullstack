"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "./Hero";
import { Send, Loader2 } from "lucide-react";

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="relative min-h-screen py-20 px-6 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary">03.</span> Get In Touch
          </h2>
          <p className="text-secondary max-w-2xl mx-auto text-lg">
            Although I&apos;m not currently looking for any new opportunities, my inbox
            is always open. Whether you have a question or just want to say hi, I&apos;ll
            try my best to get back to you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-3xl p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative group">
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all peer"
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 top-3 text-secondary transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-primary peer-valid:-top-6 peer-valid:text-sm pointer-events-none"
                >
                  Name
                </label>
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity -z-10" />
              </div>

              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all peer"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute left-4 top-3 text-secondary transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-primary peer-valid:-top-6 peer-valid:text-sm pointer-events-none"
                >
                  Email
                </label>
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity -z-10" />
              </div>
            </div>

            <div className="relative group mt-8">
              <textarea
                id="message"
                required
                rows={5}
                className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all peer resize-none"
                placeholder=" "
              />
              <label
                htmlFor="message"
                className="absolute left-4 top-3 text-secondary transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-primary peer-valid:-top-6 peer-valid:text-sm pointer-events-none"
              >
                Message
              </label>
              <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity -z-10" />
            </div>

            <div className="flex justify-center mt-8">
              <MagneticButton className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium tracking-wide hover:shadow-[0_0_20px_var(--primary)] transition-shadow flex items-center gap-2">
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : isSuccess ? (
                  "Message Sent!"
                ) : (
                  <>
                    Say Hello <Send className="w-4 h-4" />
                  </>
                )}
              </MagneticButton>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
