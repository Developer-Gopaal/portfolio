"use client"

import { useRef } from "react"
import { Code2, MonitorSmartphone, Database } from "lucide-react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function About() {
  const container = useRef<HTMLElement>(null)

  const cards = [
    {
      title: "Frontend Engineering",
      desc: "Architecting scaleable, pixel-perfect user interfaces using React, Next.js, and modern CSS frameworks.",
      icon: <MonitorSmartphone size={24} className="text-blue-400" />
    },
    {
      title: "Backend Development",
      desc: "Building robust APIs, complex business logic, and working with Node.js and scalable databases.",
      icon: <Database size={24} className="text-purple-400" />
    },
    {
      title: "Clean Code",
      desc: "Passionate about writing clean, maintainable, and type-safe code using TypeScript and best practices.",
      icon: <Code2 size={24} className="text-green-400" />
    }
  ]

  useGSAP(() => {
    gsap.fromTo(".about-header",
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

    gsap.fromTo(".about-text",
      { y: 30, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power3.out", 
        autoAlpha: 1,
        delay: 0.2,
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    )

    const aboutCards = gsap.utils.toArray(".about-card")
    gsap.fromTo(aboutCards,
      { x: 30, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.6, 
        ease: "power3.out", 
        autoAlpha: 1,
        stagger: 0.15,
        delay: 0.3,
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: container });

  return (
    <section id="about" ref={container} className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div
        className="about-header mb-16 md:mb-24 text-center md:text-left opacity-0 translate-y-8"
        style={{ willChange: "transform, opacity" }}
      >
        <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3 block">01 // About Me</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Bridging the gap between <br className="hidden md:block"/> design and engineering.</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-transparent mx-auto md:mx-0 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        <div
          className="about-text opacity-0 translate-y-8"
          style={{ willChange: "transform, opacity" }}
        >
          <p className="text-lg text-gray-400 leading-relaxed mb-6 font-light">
            I'm a passionate Software Developer with a strong focus on building highly interactive, accessible, and performant web applications. With expertise in the JavaScript ecosystem, I enjoy turning complex problems into elegant, user-friendly solutions.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed font-light mb-8">
            My approach involves a deep understanding of Apple-style minimalism, blending beautiful animations with robust engineering principles. Whether it's a sleek frontend interface or a scalable backend service, I strive for excellence in every line of code.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              className="about-card glass-card p-6 rounded-2xl flex items-start gap-4 transition-all duration-300 hover:bg-white/5 opacity-0 translate-x-8 hover:scale-[1.02]"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="p-3 glass rounded-xl shrink-0">
                {card.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white">{card.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
