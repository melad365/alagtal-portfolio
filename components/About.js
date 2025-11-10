'use client'

import { Award, Coffee, Heart, Users } from 'lucide-react'

const stats = [
  { icon: Coffee, value: "500+", label: "Cups of Coffee", color: "from-orange-500 to-yellow-500" },
  { icon: Users, value: "50+", label: "Happy Clients", color: "from-blue-500 to-purple-500" },
  { icon: Award, value: "15+", label: "Awards Won", color: "from-purple-500 to-pink-500" },
  { icon: Heart, value: "1000+", label: "Lines of Code", color: "from-pink-500 to-rose-500" }
]

export default function About() {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950"></div>

      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-transparent bg-clip-text">
              About Me
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Passionate developer with a love for creating beautiful experiences
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image side */}
          <div
            className="relative"
            style={{animation: 'fadeIn 0.6s ease-out forwards 0.2s', opacity: 0}}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20"></div>
              <img
                src="/images/profile-photo.PNG"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full filter blur-3xl opacity-20"></div>
          </div>

          {/* Text side */}
          <div
            className="space-y-6"
            style={{animation: 'fadeIn 0.6s ease-out forwards 0.4s', opacity: 0}}
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-3xl font-bold text-white mb-4">
                Hi, I'm Anas Alagtal
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a full-stack developer with over 7 years of experience building web applications that make a difference. My journey in tech started with a simple "Hello World" and evolved into a passion for creating elegant solutions to complex problems.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                I specialize in React, Next.js, and Node.js, but I'm always excited to learn new technologies. When I'm not coding, you'll find me contributing to open-source projects, writing technical articles, or mentoring aspiring developers.
              </p>
              <p className="text-gray-300 leading-relaxed">
                My approach combines technical excellence with a deep understanding of user needs. I believe the best software is invisible - it just works, and makes people's lives better.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center hover:-translate-y-2 transition-transform duration-300"
                style={{animation: `fadeIn 0.6s ease-out forwards ${0.6 + index * 0.1}s`, opacity: 0}}
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${stat.color} mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className={`text-4xl font-bold mb-2 bg-gradient-to-r ${stat.color} text-transparent bg-clip-text`}>
                  {stat.value}
                </div>
                <div className="text-gray-400">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
