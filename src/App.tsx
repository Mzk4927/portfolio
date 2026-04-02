import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Github, Linkedin, Mail, Cpu, Brain, Rocket } from 'lucide-react';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubProjects from './components/GitHubProjects';
import Contact from './components/Contact';
import profilePic from './public/my_pic.webp';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark-bg flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 border-4 border-neon-blue border-t-neon-purple rounded-full mb-8"
            />
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold tracking-widest bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent"
            >
              INITIALIZING SYSTEMS...
            </motion.h1>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!loading && (
        <>
          <Background3D />
          <Navbar />

          <main className="pt-24 md:pt-32">
            {/* Hero Section */}
            <section id="home" className="min-h-[90vh] flex items-center justify-center px-6 relative">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-left z-10"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-neon-blue text-xs font-bold tracking-widest uppercase mb-6"
                  >
                    Available for innovation & collaboration
                  </motion.div>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 tracking-tighter leading-tight">
                    MUHAMMAD <br />
                    <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">ZARAR</span>
                  </h1>
                  <p className="text-lg md:text-xl text-white/80 font-medium mb-6 max-w-xl">
                    AI Engineer | Full Stack Developer | Robotics Enthusiast
                  </p>
                  <p className="text-white/50 text-base md:text-lg mb-10 max-w-lg leading-relaxed">
                    "Building intelligent systems with AI, robotics, and scalable web technologies"
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-6">
                    <motion.a
                      href="#projects"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 rounded-2xl bg-gradient-to-r from-neon-blue to-neon-purple text-dark-bg font-bold text-lg shadow-[0_0_20px_rgba(0,242,255,0.3)] cursor-pointer"
                    >
                      View Projects
                    </motion.a>
                    <motion.div className="flex gap-4">
                      <a href="https://github.com/mzk4927" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                        <Github size={24} />
                      </a>
                      <a href="https://linkedin.com/in/muhammad-zarar" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                        <Linkedin size={24} />
                      </a>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative flex justify-center lg:justify-end"
                >
                  <div className="relative group">
                    {/* Professional Glow Ring */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse"></div>
                    
                    <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-white/20 p-2 glass">
                      <div className="w-full h-full rounded-full overflow-hidden relative">
                        <img 
                          src={profilePic}
                          alt="Muhammad Zarar"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 filter brightness-110 contrast-110"
                          loading="eager"
                          decoding="async"
                          fetchPriority="high"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/20 to-transparent mix-blend-overlay" />
                      </div>
                    </div>
                    
                    {/* Decorative Tech Elements */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-neon-blue rounded-tr-2xl" />
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-neon-purple rounded-bl-2xl" />
                  </div>
                </motion.div>
              </div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 hidden md:block"
              >
                <ChevronDown size={32} />
              </motion.div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 px-6 relative overflow-hidden">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="w-full aspect-square rounded-3xl overflow-hidden glass p-2">
                      <div className="w-full h-full rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center overflow-hidden relative group">
                        <img 
                          src={profilePic}
                          alt="Muhammad Zarar"
                          className="w-full h-full object-cover object-top opacity-60 group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8 right-8">
                          <div className="glass p-4 rounded-2xl">
                            <p className="text-sm font-bold text-neon-blue mb-1">CURRENT STATUS</p>
                            <p className="text-white/80">Final Year Computer Engineering @ NUTECH</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-neon-blue/20 blur-[100px] -z-10" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-neon-purple/20 blur-[100px] -z-10" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Architecting the <span className="text-neon-blue">Future</span></h2>
                    <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                      <p>
                        I am a final-year Computer Engineering student at NUTECH, Islamabad, specializing in Artificial Intelligence, Machine Learning, and Full Stack Development.
                      </p>
                      <p>
                        My passion lies at the intersection of hardware and software. I've spent my academic career building autonomous systems, AR navigation tools, and high-performance cloud applications.
                      </p>
                      <p>
                        Whether it's training YOLO models for real-time detection or architecting scalable PostgreSQL databases, I thrive on solving complex technical challenges that have a real-world impact.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-12">
                      <div className="glass p-4 rounded-2xl text-center">
                        <Cpu className="mx-auto mb-2 text-neon-blue" size={24} />
                        <p className="text-xs font-bold text-white/40 uppercase">Robotics</p>
                      </div>
                      <div className="glass p-4 rounded-2xl text-center">
                        <Brain className="mx-auto mb-2 text-neon-purple" size={24} />
                        <p className="text-xs font-bold text-white/40 uppercase">AI / ML</p>
                      </div>
                      <div className="glass p-4 rounded-2xl text-center">
                        <Rocket className="mx-auto mb-2 text-neon-blue" size={24} />
                        <p className="text-xs font-bold text-white/40 uppercase">Full Stack</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            <Skills />

            {/* Experience Section */}
            <section className="py-24 px-6">
              <div className="max-w-4xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <h2 className="text-4xl font-bold mb-4">Professional <span className="text-neon-purple">Journey</span></h2>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon-blue to-neon-purple" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-neon-blue">Intern - AI & Computer Vision</h3>
                      <p className="text-xl text-white/80">NESCOM</p>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-bold">
                      2024 - Present
                    </div>
                  </div>
                  <ul className="space-y-4 text-white/60 text-lg">
                    <li className="flex gap-3">
                      <span className="text-neon-purple font-bold">▹</span>
                      Developing advanced computer vision algorithms for real-time surveillance and object tracking.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-neon-purple font-bold">▹</span>
                      Optimizing deep learning models for deployment on edge devices with limited computational power.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-neon-purple font-bold">▹</span>
                      Collaborating with cross-functional teams to integrate AI modules into existing hardware systems.
                    </li>
                  </ul>
                </motion.div>
              </div>
            </section>

            <Projects />
            <GitHubProjects />
            <Contact />

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-white/5 text-center">
              <div className="max-w-6xl mx-auto">
                <div className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-6">
                  MZ.
                </div>
                <p className="text-white/40 text-sm mb-8">
                  © 2026 Muhammad Zarar. Designed with futuristic precision.
                </p>
                <div className="flex justify-center gap-6">
                  <a href="https://github.com/mzk4927" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-neon-blue transition-colors"><Github size={20} /></a>
                  <a href="https://linkedin.com/in/muhammad-zarar" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-neon-purple transition-colors"><Linkedin size={20} /></a>
                  <a href="mailto:mzk4927@gmail.com" className="text-white/40 hover:text-neon-blue transition-colors"><Mail size={20} /></a>
                </div>
              </div>
            </footer>
          </main>
        </>
      )}
    </div>
  );
}
