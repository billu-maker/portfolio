import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-columns-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Let's build something <br />
              <span className="text-neon-blue">extraordinary</span> together.
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-md">
              Whether you have a specific project in mind or just want to explore how AI automation can help your business, I'm always open to a conversation.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 text-neon-blue group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Email</p>
                  <p className="text-xl font-medium">hello@ahamedbilal.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 text-neon-purple group-hover:scale-110 transition-transform">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-bold">WhatsApp</p>
                  <p className="text-xl font-medium">+1 (234) 567-890</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 text-neon-blue group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Location</p>
                  <p className="text-xl font-medium">Remote / Global</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              {[
                { icon: <Github size={20} />, href: "#" },
                { icon: <Linkedin size={20} />, href: "#" },
                { icon: <MessageCircle size={20} />, href: "#" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-blue/50 hover:text-neon-blue transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl glass border-white/5 relative"
          >
            <form className="space-y-6">
              <div className="grid md:grid-columns-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-2">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-neon-blue/50 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-neon-blue/50 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="Project Inquiry"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-neon-blue/50 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-2">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-neon-blue/50 outline-none transition-all resize-none"
                />
              </div>
              <button className="w-full py-5 rounded-2xl bg-gradient-to-r from-neon-blue to-neon-purple text-black font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
