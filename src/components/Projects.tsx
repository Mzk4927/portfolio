import { motion } from 'motion/react';
import { ExternalLink, Github, Bot, Hand, Accessibility, Search, FileText } from 'lucide-react';

const initialProjects = [
  {
    title: "Autonomous Rover",
    description: "A robotics navigation system built with ROS2 for autonomous exploration and obstacle avoidance.",
    icon: Bot,
    tags: ["ROS2", "Robotics", "Navigation"],
    github: "https://github.com/mzk4927/autonomous-rover",
    demo: "https://demo.example.com/rover"
  },
  {
    title: "AI Gesture Recognition",
    description: "Real-time hand gesture recognition system for human-computer interaction using OpenCV and MediaPipe.",
    icon: Hand,
    tags: ["OpenCV", "MediaPipe", "Python"],
    github: "https://github.com/mzk4927/gesture-recognition",
    demo: "https://demo.example.com/gesture"
  },
  {
    title: "Special Needs Platform",
    description: "A full-stack mobile platform designed to assist individuals with special needs, featuring accessibility tools.",
    icon: Accessibility,
    tags: ["React Native", "Node.js", "PostgreSQL"],
    github: "https://github.com/mzk4927/special-needs-platform",
    demo: "https://demo.example.com/special-needs"
  },
  {
    title: "YOLO Object Detection",
    description: "High-performance object detection system optimized for real-time edge computing and surveillance.",
    icon: Search,
    tags: ["YOLOv8", "Deep Learning", "PyTorch"],
    github: "https://github.com/mzk4927/yolo-detection",
    demo: "https://demo.example.com/yolo"
  },
  {
    title: "NLP Resume Classifier",
    description: "Automated resume screening tool using NLP to categorize and rank candidates based on job descriptions.",
    icon: FileText,
    tags: ["NLP", "Scikit-learn", "Python"],
    github: "https://github.com/mzk4927/resume-classifier",
    demo: "https://demo.example.com/resume"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-neon-blue">Creations</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A showcase of projects bridging the gap between hardware and intelligent software.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-3xl overflow-hidden group flex flex-col h-full"
            >
              <div className="h-48 bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center relative shrink-0">
                <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(white,transparent_70%)]" />
                <project.icon size={64} className="text-white/20 group-hover:text-neon-blue transition-colors duration-500" />

                <div className="absolute top-4 right-4 flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 transition-colors"
                    title="View Code"
                  >
                    <Github size={18} />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 hover:bg-neon-purple/20 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-neon-blue/80">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-neon-blue transition-colors">{project.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-neon-blue hover:text-dark-bg font-bold transition-all duration-300 text-sm"
                  >
                    <Github size={16} />
                    View Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 rounded-xl bg-neon-purple/20 border border-neon-purple/30 hover:bg-neon-purple text-white hover:text-dark-bg font-bold transition-all duration-300 text-sm"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
