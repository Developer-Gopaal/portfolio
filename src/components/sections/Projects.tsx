"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { Github, ExternalLink } from "lucide-react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const projects = [
  {
    title: "E-Commerce OS",
    description: "A comprehensive headless e-commerce store built with Next.js, Stripe, and Postgres. Features an admin dashboard, real-time analytics, and sleek UI.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    github: "#",
    live: "#"
  },
  {
    title: "AI Image Generator",
    description: "Web application that leverages OpenAI API to generate unique images based on user prompts. Includes gallery and user authentication.",
    tech: ["React", "Node.js", "OpenAI", "MongoDB"],
    github: "#",
    live: "#"
  },
  {
    title: "Financial Dashboard",
    description: "A highly interactive dashboard for visualizing financial data using chart libraries. Liquid glass UI with real-time API integrations.",
    tech: ["Vue.js", "Framer Motion", "Chart.js", "Firebase"],
    github: "#",
    live: "#"
  },
  {
    title: "Developer Blogging Platform",
    description: "A minimal blogging platform tailor-made for developers supporting MDX, code highlighting, and server-side rendering for optimal SEO.",
    tech: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    github: "#",
    live: "#"
  }
]

export default function Projects() {
  const container = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.fromTo(".projects-header",
      { y: 30, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power3.out", 
        autoAlpha: 1,
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    )
    
    gsap.utils.toArray(".project-card").forEach((card: any) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          ease: "power3.out", 
          autoAlpha: 1,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="projects" ref={container} className="py-24 px-6 max-w-7xl mx-auto relative z-10 w-full">
      <div
        className="projects-header mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left opacity-0 translate-y-8"
        style={{ willChange: "transform, opacity" }}
      >
        <div>
          <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3 block">02 // Selected Works</span>
          <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
        </div>
        <a href="https://github.com/gopal" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mx-auto md:mx-0">
          View all on GitHub <ExternalLink size={14} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {projects.map((project, idx) => (
          <div
            key={project.title}
            className="project-card glass-card rounded-[2rem] p-8 md:p-10 flex flex-col h-full relative group transition-all duration-500 opacity-0 translate-y-12 hover:-translate-y-2 hover:scale-[1.01]"
            style={{ willChange: "transform, opacity" }}
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
                  <span className="text-xl font-bold">{project.title.charAt(0)}</span>
                </div>
                <div className="flex gap-4">
                  <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.live} className="text-gray-400 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 font-light mb-8 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-mono text-blue-300 bg-blue-900/30 px-3 py-1.5 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
