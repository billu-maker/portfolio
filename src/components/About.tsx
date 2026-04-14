import { motion } from 'motion/react';
import { Code2, Cpu, Globe, Zap } from 'lucide-react';

const highlights = [
  {
    icon: <Globe className="text-neon-blue" />,
    title: "Web Development",
    desc: "Crafting high-performance, responsive web applications using modern frameworks like React and Tailwind CSS."
  },
  {
    icon: <Cpu className="text-neon-purple" />,
    title: "AI Automation",
    desc: "Building intelligent chatbots and automated workflows to streamline business processes and enhance user engagement."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-columns-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Passionate about <br />
              <span className="text-neon-blue">Innovation</span> & <span className="text-neon-purple">Efficiency</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              I'm Ahamed Bilal, a developer dedicated to bridging the gap between complex technology and intuitive user experiences. 
              With expertise in both frontend development and AI-driven automation, I help businesses scale by building smart, 
              scalable solutions that work 24/7.
            </p>
            
            <div className="grid sm:grid-columns-2 gap-6">
              {highlights.map((item, i) => (
                <div key={i} className="p-6 rounded-2xl glass hover:border-neon-blue/30 transition-colors group">
                  <div className="mb-4 p-3 rounded-xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass p-4 relative z-10">
              <img 
                src="https://picsum.photos/seed/developer/800/800" 
                alt="Ahamed Bilal" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-blue/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-neon-purple/20 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full animate-pulse-slow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
