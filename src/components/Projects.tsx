import { motion } from 'motion/react';
import { ExternalLink, Github, Code } from 'lucide-react';

const projects = [
  {
    title: "AI Chatbot for Business",
    desc: "A sophisticated NLP-driven chatbot integrated with WhatsApp and Facebook Messenger for automated customer support.",
    image: "https://picsum.photos/seed/chatbot/600/400",
    tags: ["OpenAI", "Node.js", "React", "WhatsApp API"],
    live: "#",
    github: "#"
  },
  {
    title: "E-commerce Website",
    desc: "A premium online store with real-time inventory management, secure payments, and a futuristic glassmorphism UI.",
    image: "https://picsum.photos/seed/ecommerce/600/400",
    tags: ["Next.js", "Stripe", "Tailwind", "Firebase"],
    live: "#",
    github: "#"
  },
  {
    title: "Lead Automation System",
    desc: "Automated workflow that captures leads from social media and syncs them with CRM, sending instant follow-up emails.",
    image: "https://picsum.photos/seed/automation/600/400",
    tags: ["Python", "Make.com", "Zapier", "Airtable"],
    live: "#",
    github: "#"
  },
  {
    title: "SaaS Dashboard",
    desc: "A data-rich analytics dashboard for tracking business metrics with interactive charts and real-time updates.",
    image: "https://picsum.photos/seed/dashboard/600/400",
    tags: ["React", "D3.js", "Supabase", "Motion"],
    live: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-neon-blue">Projects</span></h2>
            <p className="text-white/50 max-w-xl">
              A selection of my recent work in web development and AI automation. Each project is built with a focus on performance and user experience.
            </p>
          </div>
          <a href="#" className="text-neon-purple font-bold flex items-center gap-2 hover:underline">
            View All Projects <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid md:grid-columns-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden glass border-white/5 hover:border-neon-blue/30 transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold uppercase tracking-wider text-white/60">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-neon-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm mb-6 line-clamp-2">
                  {project.desc}
                </p>
                
                <div className="flex items-center gap-4">
                  <a 
                    href={project.live} 
                    className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl bg-white/5 hover:bg-neon-blue hover:text-black transition-all"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl border border-white/10 hover:border-white/30 transition-all"
                  >
                    <Github size={16} /> Source
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
