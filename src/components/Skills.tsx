import { motion } from 'motion/react';
import { Terminal, Cpu, Database, Globe, Layers, GitBranch } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const skills = [
  {
    category: "Programming",
    icon: Terminal,
    items: ["Python", "C", "C++", "MATLAB"],
    level: 90,
    color: "from-blue-500 to-cyan-400"
  },
  {
    category: "AI / ML",
    icon: Cpu,
    items: ["YOLO", "OpenCV", "TensorFlow", "NLP", "Scikit-learn"],
    level: 85,
    color: "from-purple-500 to-pink-400"
  },
  {
    category: "Web Development",
    icon: Globe,
    items: ["Node.js", "Express", "React", "PostgreSQL", "Firebase"],
    level: 80,
    color: "from-emerald-500 to-teal-400"
  },
  {
    category: "Tools & Robotics",
    icon: Layers,
    items: ["ROS2", "Git", "Prisma", "Gazebo"],
    level: 75,
    color: "from-orange-500 to-yellow-400"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="text-neon-purple">Arsenal</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A comprehensive toolkit designed for building intelligent, autonomous, and scalable systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl relative group overflow-hidden flex flex-col"
            >
              <div className={cn(
                "absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-10 blur-2xl transition-opacity group-hover:opacity-20",
                skill.color
              )} />
              
              <div className="mb-6 p-3 rounded-2xl bg-white/5 w-fit group-hover:bg-neon-blue/10 transition-colors">
                <skill.icon className="text-neon-blue" size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-2">{skill.category}</h3>
              
              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={cn("h-full bg-gradient-to-r", skill.color)}
                />
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {skill.items.map((item) => (
                  <span 
                    key={item}
                    className="text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/70 group-hover:border-neon-blue/30 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
