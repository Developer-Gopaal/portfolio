"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, CheckCircle } from "lucide-react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const container = useRef<HTMLElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

    tl.fromTo(".contact-header", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", autoAlpha: 1 }
    )
    .fromTo(".contact-form", 
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", autoAlpha: 1 },
      "-=0.4"
    );
  }, { scope: container });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      
      setTimeout(() => setIsSuccess(false), 3000)
    }, 1500)
  }

  return (
    <section id="contact" ref={container} className="py-24 px-6 relative z-10 w-full mb-20">
      <div
        className="contact-header max-w-xl mx-auto text-center mb-16 opacity-0 translate-y-8"
        style={{ willChange: "transform, opacity" }}
      >
        <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3 block">04 // Get In Touch</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's work together!</h2>
        <p className="text-gray-400 font-light leading-relaxed">
          I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
      </div>

      <div
        className="contact-form max-w-2xl mx-auto glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden opacity-0 translate-y-10"
        style={{ willChange: "transform, opacity" }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Name</label>
              <input
                type="text"
                id="name"
                required
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all font-light placeholder-gray-500"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Email</label>
              <input
                type="email"
                id="email"
                required
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all font-light placeholder-gray-500"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-1">Message</label>
            <textarea
              id="message"
              required
              rows={5}
              placeholder="How can I help you?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all resize-none font-light placeholder-gray-500"
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isSubmitting || isSuccess}
            className={`w-full py-4 rounded-2xl font-semibold flex flex-col items-center justify-center transition-all duration-300 overflow-hidden relative ${
              isSuccess ? 'bg-green-500/20 text-green-400' : 'bg-white text-black'
            }`}
          >
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                <motion.div
                  key="submitting"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"
                />
              ) : isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle size={20} />
                  <span>Message Sent</span>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span>Send Message</span>
                  <Send size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </form>
      </div>
    </section>
  )
}
