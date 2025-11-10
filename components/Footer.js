'use client'

import { Github, Linkedin, Mail, Twitter, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-b from-slate-950 to-black py-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left side - Name and tagline */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 text-transparent bg-clip-text mb-2">
              Anas Alagtal
            </h3>
            <p className="text-gray-400">
              Building the web, one line at a time
            </p>
          </div>

          {/* Center - Social links */}
          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 backdrop-blur-sm rounded-full hover:bg-white/10 transition-all hover:scale-110 group"
            >
              <Github className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 backdrop-blur-sm rounded-full hover:bg-white/10 transition-all hover:scale-110 group"
            >
              <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 backdrop-blur-sm rounded-full hover:bg-white/10 transition-all hover:scale-110 group"
            >
              <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </a>
            <a
              href="mailto:Alagtal@example.com"
              className="p-3 bg-white/5 backdrop-blur-sm rounded-full hover:bg-white/10 transition-all hover:scale-110 group"
            >
              <Mail className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </a>
          </div>

          {/* Right side - Quick links */}
          <div className="flex gap-6 text-sm">
            <a href="#about" className="text-gray-400 hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
              Projects
            </a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            © {currentYear} Alagtal. Built with
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            and Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
