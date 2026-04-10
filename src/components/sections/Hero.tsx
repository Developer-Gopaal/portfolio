"use client"

import { useRef } from "react"
import { ArrowRight, Download } from "lucide-react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(".hero-badge",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, autoAlpha: 1 }
    )
    .fromTo(".hero-title",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, autoAlpha: 1 },
      "-=0.8"
    )
    .fromTo(".hero-desc",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, autoAlpha: 1 },
      "-=0.8"
    )
    .fromTo(".hero-buttons",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, autoAlpha: 1 },
      "-=0.8"
    );

    // Decorative floating glass cards
    gsap.to(".hero-decor-1", {
      y: -20,
      rotation: 5,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".hero-decor-2", {
      y: 20,
      rotation: -5,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1
    });

  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-[100svh] flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10 w-full pt-16">
        <div
          className="hero-badge inline-flex glass-button px-4 py-2 rounded-full mb-8 text-sm text-blue-300 font-medium opacity-0 translate-y-8"
          style={{ willChange: "transform, opacity" }}
        >
          <span>Available for new opportunities 🚀</span>
        </div>

        <h1
          className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 opacity-0 translate-y-8"
          style={{ willChange: "transform, opacity" }}
        >
          <span className="block text-white mb-2">Hello, I&apos;m</span>
          <span className="text-gradient">Gopal</span>
        </h1>

        <p
          className="hero-desc text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed opacity-0 translate-y-8"
          style={{ willChange: "transform, opacity" }}
        >
          A Software Developer specializing in crafting exceptional digital experiences with modern web technologies.
        </p>

        <div
          className="hero-buttons flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 translate-y-8"
          style={{ willChange: "transform, opacity" }}
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-white text-black font-semibold rounded-2xl w-full sm:w-auto overflow-hidden transition-all duration-300 hover:scale-[1.02]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <a
            href="/resume.pdf"
            className="group glass-button px-8 py-4 text-white font-medium rounded-2xl w-full sm:w-auto flex items-center justify-center gap-2"
            download
          >
            Download CV
            <Download size={18} className="text-gray-400 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
      
      {/* Decorative floating glass card */}
      <div
        className="hero-decor-1 hidden lg:block absolute top-[20%] right-[10%] w-48 h-48 rounded-[2rem] glass opacity-40 z-0 pointer-events-none"
        style={{ willChange: "transform" }}
      />
      
      <div
        className="hero-decor-2 hidden lg:block absolute bottom-[20%] left-[10%] w-64 h-64 rounded-full glass opacity-30 z-0 pointer-events-none"
        style={{ willChange: "transform" }}
      />
    </section>
  )
}
