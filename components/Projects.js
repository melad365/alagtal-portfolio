'use client'

import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics dashboard.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    title: "AI Content Generator",
    description: "An intelligent content creation tool powered by AI that generates blog posts, social media content, and marketing copy.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
    tags: ["React", "OpenAI", "TypeScript", "Tailwind"],
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-teal-500 to-cyan-500"
  },
  {
    title: "Task Management App",
    description: "A collaborative project management tool with real-time updates, team chat, and advanced task tracking features.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
    tags: ["React", "Firebase", "Redux", "Material-UI"],
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-cyan-500 to-sky-500"
  },
  {
    title: "Social Media Dashboard",
    description: "Analytics dashboard for managing multiple social media accounts with scheduling, insights, and performance tracking.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    tags: ["Vue.js", "Express", "PostgreSQL", "Chart.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-lime-500 to-emerald-500"
  },
  {
    title: "Fitness Tracking App",
    description: "Mobile-first fitness application with workout plans, progress tracking, and nutrition guidance powered by ML recommendations.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=500&fit=crop",
    tags: ["React Native", "Node.js", "TensorFlow", "AWS"],
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    title: "Real Estate Platform",
    description: "Property listing and management platform with virtual tours, mortgage calculator, and appointment scheduling.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Mapbox"],
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-teal-500 to-emerald-500"
  }
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-transparent bg-clip-text">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Some of my recent work that I'm proud of
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
              style={{
                animation: `fadeIn 0.6s ease-out forwards ${index * 0.1}s`,
                opacity: 0
              }}
            >
              {/* Project image */}
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60`}></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay with links */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all transform hover:scale-110"
                  >
                    <Github className="w-6 h-6 text-white" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all transform hover:scale-110"
                  >
                    <ExternalLink className="w-6 h-6 text-white" />
                  </a>
                </div>
              </div>

              {/* Project info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${project.gradient} text-white`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative gradient */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${project.gradient}`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
