'use client'

import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "Liberty IT",
    period: "Jan 2022 - Present",
    description: "Leading development of enterprise-scale web applications using React, Node.js, and AWS. Mentoring junior developers and implementing best practices.",
    achievements: [
      "Reduced application load time by 60% through optimization",
      "Led team of 5 developers on major product redesign",
      "Implemented CI/CD pipeline reducing deployment time by 80%"
    ],
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Software Support",
    company: "Name.com",
    period: "March 2020 - Dec 2021",
    description: "Developed and maintained multiple client projects using modern web technologies. Collaborated with designers and product managers.",
    achievements: [
      "Built 15+ successful client projects from scratch",
      "Improved code quality with comprehensive testing",
      "Reduced bug reports by 45% through better QA processes"
    ],
    color: "from-teal-500 to-cyan-500"
  }
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950"></div>

      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-transparent bg-clip-text">
              Work Experience
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My professional journey in tech
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500 opacity-20"></div>

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{
                  animation: `fadeIn 0.6s ease-out forwards ${index * 0.2}s`,
                  opacity: 0
                }}
              >
                {/* Content card */}
                <div className="flex-1 w-full">
                  <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>

                    {/* Header */}
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-1">
                            {exp.title}
                          </h3>
                          <p className={`text-lg font-semibold bg-gradient-to-r ${exp.color} text-transparent bg-clip-text`}>
                            {exp.company}
                          </p>
                        </div>
                        <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${exp.color}`}>
                          <Briefcase className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-400 mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>

                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} flex-shrink-0`}></span>
                            <span className="text-gray-400 text-sm">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} shadow-lg`}>
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} animate-ping absolute`}></div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
