import { motion } from 'motion/react';
import { Send, Mail, Phone, Linkedin, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-neon-purple">Connect</span></h2>
            <p className="text-white/60 mb-12 text-lg">
              Have a project in mind or just want to discuss the future of AI and Robotics? 
              I'm always open to new opportunities and collaborations.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                  <Mail className="text-neon-blue" />
                </div>
                <div>
                  <p className="text-white/40 text-sm">Email Me</p>
                  <p className="text-lg font-medium">mzk4927@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-purple/20 transition-colors">
                  <Phone className="text-neon-purple" />
                </div>
                <div>
                  <p className="text-white/40 text-sm">Phone</p>
                  <p className="text-lg font-medium">+92 348 8561042</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                  <Linkedin className="text-neon-blue" />
                </div>
                <div>
                  <p className="text-white/40 text-sm">LinkedIn</p>
                  <p className="text-lg font-medium">linkedin.com/in/muhammad-zarar</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                  <MapPin className="text-neon-blue" />
                </div>
                <div>
                  <p className="text-white/40 text-sm">Location</p>
                  <p className="text-lg font-medium">Islamabad, Pakistan</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-10 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-white/60 ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-blue transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/60 ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-blue transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/60 ml-1">Subject</label>
                <input 
                  type="text" 
                  placeholder="Project Inquiry"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-blue transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/60 ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-blue transition-colors resize-none"
                />
              </div>
              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-dark-bg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
