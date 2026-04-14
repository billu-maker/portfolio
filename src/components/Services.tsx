import { motion } from 'motion/react';
import { Globe, Cpu, Zap, BarChart3, MessageSquare, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Globe className="text-neon-blue" />,
    title: "Web Development",
    desc: "Custom, high-performance websites and web applications built with the latest technologies."
  },
  {
    icon: <Cpu className="text-neon-purple" />,
    title: "AI Automation",
    desc: "Intelligent automation solutions that use AI to handle repetitive tasks and improve efficiency."
  },
  {
    icon: <MessageSquare className="text-neon-blue" />,
    title: "Chatbot Solutions",
    desc: "Advanced conversational AI for customer support, lead generation, and internal business tools."
  },
  {
    icon: <Zap className="text-neon-purple" />,
    title: "Workflow Optimization",
    desc: "Streamlining your business processes by connecting tools and automating data flows."
  },
  {
    icon: <BarChart3 className="text-neon-blue" />,
    title: "Business Intelligence",
    desc: "Data-driven insights and automated reporting systems to help you make better decisions."
  },
  {
    icon: <ShieldCheck className="text-neon-purple" />,
    title: "Maintenance & Support",
    desc: "Continuous monitoring and updates to ensure your digital assets remain secure and performant."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">My <span className="text-neon-blue">Services</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            I offer a range of specialized services designed to help businesses leverage the power of modern web technology and artificial intelligence.
          </p>
        </div>

        <div className="grid sm:grid-columns-2 lg:grid-columns-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl glass border-white/5 hover:border-neon-blue/30 transition-all group"
            >
              <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 group-hover:bg-neon-blue/10 transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-neon-blue transition-colors">{service.title}</h3>
              <p className="text-white/50 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
