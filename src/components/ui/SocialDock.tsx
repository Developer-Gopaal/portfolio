"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, Mail, Code, TerminalSquare, Instagram } from "lucide-react"

const socials = [
  { name: "GitHub", icon: <Github size={20} />, href: "https://github.com/gopal" },
  { name: "LinkedIn", icon: <Linkedin size={20} />, href: "https://linkedin.com/in/gopal" },
  { name: "Twitter", icon: <Twitter size={20} />, href: "https://twitter.com/gopal" },
  { name: "Instagram", icon: <Instagram size={20} />, href: "https://instagram.com/gopal" },
  { name: "LeetCode", icon: <Code size={20} />, href: "https://leetcode.com/gopal" },
  { name: "HackerRank", icon: <TerminalSquare size={20} />, href: "https://hackerrank.com/gopal" },
  { name: "Email", icon: <Mail size={20} />, href: "mailto:hello@gopal.dev" },
]

export default function SocialDock() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/10 backdrop-blur-2xl rounded-2xl p-2 px-4 shadow-2xl border border-white/20 hidden md:flex items-center gap-3"
    >
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          className="relative group p-2.5 rounded-xl hover:bg-white/10 transition-colors"
          aria-label={social.name}
        >
          <div className="text-gray-400 group-hover:text-white group-hover:scale-110 transition-all duration-300">
            {social.icon}
          </div>
          
          {/* Tooltip */}
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-xs font-medium text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl border border-white/10">
            {social.name}
            {/* Arrow */}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-solid border-t-[#1a1a1a] border-t-4 border-x-transparent border-x-4 border-b-0" />
          </span>
        </a>
      ))}
    </motion.div>
  )
}
