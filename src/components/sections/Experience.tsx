"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { Briefcase, GraduationCap, MapPin } from "lucide-react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const timeline = [
  {
    type: "work",
    title: "Senior Frontend Engineer",
    company: "TechNova Solutions",
    location: "Remote",
    period: "2023 - Present",
    description: "Leading the frontend development of an enterprise SaaS platform. Migrated legacy React to Next.js reducing load times by 40%."
  },
  {
    type: "work",
    title: "Software Developer",
    company: "Creative Web Agency",
    location: "Bangalore, India",
    period: "2020 - 2023",
    description: "Developed and maintained 15+ client websites. Implemented complex UI animations using Framer Motion and GSAP."
  },
  {
    type: "education",
    title: "Bachelor of Technology",
    company: "ABC Institute of Technology",
    location: "Mumbai, India",
    period: "2016 - 2020",
    description: "Graduated with Honors. Specialization in Computer Science and Engineering."
  }
]

export default function Experience() {
  const container = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.fromTo(".experience-header",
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
    
    gsap.utils.toArray(".timeline-item").forEach((item: any) => {
      gsap.fromTo(item,
        { x: -40, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 0.8, 
          ease: "power3.out", 
          autoAlpha: 1,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="experience" ref={container} className="py-24 px-6 max-w-4xl mx-auto relative z-10 w-full">
      <div
        className="experience-header mb-16 md:mb-24 text-center opacity-0 translate-y-8"
        style={{ willChange: "transform, opacity" }}
      >
        <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3 block">03 // Background</span>
        <h2 className="text-4xl md:text-5xl font-bold">Experience & Education</h2>
      </div>

      <div className="relative border-l border-white/10 ml-6 md:ml-10">
        {timeline.map((item, idx) => (
          <div
            key={idx}
            className="timeline-item mb-16 pl-10 relative group opacity-0 -translate-x-10"
            style={{ willChange: "transform, opacity" }}
          >
            {/* Timeline dot */}
            <div className="absolute w-14 h-14 bg-[#0a0a0a] border border-white/10 rounded-2xl flex items-center justify-center -left-[28px] top-0 group-hover:scale-110 group-hover:bg-blue-900/40 transition-all duration-300">
              {item.type === "work" ? (
                <Briefcase size={20} className="text-blue-400" />
              ) : (
                <GraduationCap size={20} className="text-purple-400" />
              )}
            </div>

            <div className="glass-card p-8 rounded-[2rem] hover:bg-white/5 transition-colors duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{item.title}</h3>
                  <div className="text-blue-400 text-lg font-medium tracking-wide">
                    {item.company}
                  </div>
                </div>
                <div className="flex flex-col md:items-end gap-1">
                  <span className="glass px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-gray-300 border-white/10 w-fit">
                    {item.period}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={14} /> {item.location}
                  </span>
                </div>
              </div>
              
              <div className="w-12 h-px bg-white/20 my-4" />
              
              <p className="text-gray-400 leading-relaxed font-light text-base md:text-lg">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
