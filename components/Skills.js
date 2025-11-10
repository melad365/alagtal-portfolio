'use client'

import { Code2, Database, Palette, Rocket, Smartphone, Zap } from 'lucide-react'

const skills = [
  {
    category: "Frontend",
    icon: Code2,
    color: "from-emerald-500 to-teal-500",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"]
  },
  {
    category: "Backend",
    icon: Database,
    color: "from-teal-500 to-cyan-500",
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs"]
  },
  {
    category: "UI/UX Design",
    icon: Palette,
    color: "from-cyan-500 to-sky-500",
    skills: ["Figma", "Adobe XD", "Responsive Design", "Animation", "Prototyping"]
  },
  {
    category: "DevOps",
    icon: Rocket,
    color: "from-lime-500 to-emerald-500",
    skills: ["Docker", "AWS", "CI/CD", "GitHub Actions", "Vercel"]
  },
  {
    category: "Mobile",
    icon: Smartphone,
    color: "from-green-500 to-emerald-500",
    skills: ["React Native", "PWA", "Responsive Web", "Mobile-First Design"]
  },
  {
    category: "Performance",
    icon: Zap,
    color: "from-emerald-500 to-green-500",
    skills: ["Code Optimization", "SEO", "Web Vitals", "Lazy Loading", "Caching"]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-transparent bg-clip-text">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, index) => {
            const Icon = skillGroup.icon
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
                style={{
                  animation: `fadeIn 0.5s ease-out forwards ${index * 0.1}s`,
                  opacity: 0
                }}
              >
                {/* Gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${skillGroup.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>

                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${skillGroup.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Category */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {skillGroup.category}
                </h3>

                {/* Skills list */}
                <ul className="space-y-2">
                  {skillGroup.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-center text-gray-300 group-hover:text-white transition-colors"
                    >
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${skillGroup.color} mr-3`}></span>
                      {skill}
                    </li>
                  ))}
                </ul>

                {/* Hover effect overlay */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${skillGroup.color} opacity-0 group-hover:opacity-20 blur-3xl rounded-full transition-opacity duration-300`}></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
