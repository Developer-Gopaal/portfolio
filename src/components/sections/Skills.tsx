"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const categories = [
  {
    name: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"]
  },
  {
    name: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Framer Motion"]
  },
  {
    name: "Databases & Tools",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Git", "Docker", "AWS / Vercel"]
  }
]

export default function Skills() {
  const container = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.fromTo(".skills-header",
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
    
    gsap.utils.toArray(".skill-category").forEach((category: any, idx) => {
      gsap.fromTo(category,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          ease: "power3.out", 
          autoAlpha: 1,
          scrollTrigger: {
            trigger: category,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );

      const items = category.querySelectorAll(".skill-item");
      gsap.fromTo(items,
        { scale: 0.8, opacity: 0 },
        { 
          scale: 1, 
          opacity: 1, 
          duration: 0.5, 
          stagger: 0.05, 
          ease: "back.out(1.5)",
          autoAlpha: 1,
          scrollTrigger: {
            trigger: category,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="skills" ref={container} className="py-24 px-6 relative z-10 w-full">
      <div className="max-w-5xl mx-auto">
        <div
          className="skills-header text-center mb-16 opacity-0 translate-y-8"
          style={{ willChange: "transform, opacity" }}
        >
          <h2 className="text-4xl font-bold mb-4 tracking-tight">Technical Arsenal</h2>
          <p className="text-gray-400 font-light max-w-xl mx-auto">
            My toolkit for building modern applications, focused on performance and seamless user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <div
              key={category.name}
              className="skill-category glass-card p-8 rounded-3xl relative overflow-hidden group opacity-0 translate-y-10"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -z-10 group-hover:bg-white/10 transition-colors duration-500" />
              
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-white/30 block" />
                {category.name}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    key={skill}
                    className="skill-item glass-button px-4 py-2 rounded-xl text-sm text-gray-200 font-medium opacity-0 scale-90"
                    style={{ willChange: "transform, opacity" }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
