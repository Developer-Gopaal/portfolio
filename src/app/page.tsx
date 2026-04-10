"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/ui/Navbar"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Skills from "@/components/sections/Skills"
import Projects from "@/components/sections/Projects"
import Experience from "@/components/sections/Experience"
import Contact from "@/components/sections/Contact"
import Footer from "@/components/ui/Footer"
import SocialDock from "@/components/ui/SocialDock"

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="flex flex-col min-h-screen"
    >
      <Navbar />
      <Hero />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />
      <About />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />
      <Skills />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />
      <Projects />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />
      <Experience />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />
      <Contact />
      <Footer />
      <SocialDock />
    </motion.div>
  )
}
