import { Github, Linkedin, Twitter, Mail, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 relative z-10 w-full overflow-hidden shrink-0">
      {/* Subtle glass reflection effect at top edge */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start relative z-10">
          
          <div className="flex flex-col gap-4">
            <span className="font-bold text-2xl tracking-tighter w-fit">gopal<span className="text-blue-500">.</span>dev</span>
            <p className="text-gray-400 font-light text-sm max-w-xs leading-relaxed">
              Designing and building beautiful, high-performance digital experiences with modern web technologies.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Shortcuts</h4>
            <nav className="flex flex-col gap-3">
              <a href="#about" className="text-gray-400 hover:text-white transition-colors w-fit text-sm">About Me</a>
              <a href="#projects" className="text-gray-400 hover:text-white transition-colors w-fit text-sm">Projects</a>
              <a href="#experience" className="text-gray-400 hover:text-white transition-colors w-fit text-sm">Experience</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors w-fit text-sm">Contact</a>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Connect</h4>
            <div className="flex items-center gap-4">
              <a href="https://github.com/gopal" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/gopal" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com/gopal" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://instagram.com/gopal" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="mailto:hello@gopal.dev" className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-gray-400 hover:text-white transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 font-light">
            © {new Date().getFullYear()} Gopal. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500 font-light">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
