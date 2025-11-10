'use client'

import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-green-900/50 via-emerald-800/50 to-teal-800/50 animate-pulse"></div>
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="mb-8 opacity-0 animate-fadeIn" style={{animationDelay: '0.2s'}}>
          <h1 className="text-6xl md:text-8xl font-bold mb-4 text-white">
            Hi, I'm <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-transparent bg-clip-text">Alagtal</span>
          </h1>
        </div>

        <div className="mb-8 opacity-0 animate-fadeIn" style={{animationDelay: '0.4s'}}>
          <h2 className="text-2xl md:text-4xl font-semibold text-emerald-200 mb-4">
            Full Stack Developer & Creative Problem Solver
          </h2>
        </div>

        <div className="mb-12 opacity-0 animate-fadeIn" style={{animationDelay: '0.6s'}}>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            I craft beautiful, performant web applications with modern technologies.
            Passionate about clean code, intuitive UX, and solving complex problems.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 opacity-0 animate-fadeIn" style={{animationDelay: '0.8s'}}>
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-emerald-500/50"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-white/20 hover:bg-white/20 transform hover:scale-105 transition-all duration-200"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 justify-center opacity-0 animate-fadeIn" style={{animationDelay: '1s'}}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110 group"
          >
            <Github className="w-6 h-6 text-white group-hover:text-emerald-300" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110 group"
          >
            <Linkedin className="w-6 h-6 text-white group-hover:text-emerald-300" />
          </a>
          <a
            href="mailto:Alagtal@example.com"
            className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110 group"
          >
            <Mail className="w-6 h-6 text-white group-hover:text-emerald-300" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fadeIn" style={{animationDelay: '1.2s'}}>
        <a href="#about" className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors">
          <span className="text-sm">Scroll Down</span>
          <ArrowDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
