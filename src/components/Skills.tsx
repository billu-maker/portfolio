import { motion } from 'motion/react';

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 98 },
      { name: "Framer Motion", level: 85 }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js / Express", level: 88 },
      { name: "Python / Django", level: 82 },
      { name: "PostgreSQL / MongoDB", level: 85 },
      { name: "REST & GraphQL", level: 90 }
    ]
  },
  {
    title: "AI & Automation",
    skills: [
      { name: "OpenAI / Gemini API", level: 92 },
      { name: "Make.com / Zapier", level: 95 },
      { name: "LangChain", level: 80 },
      { name: "Botpress / Voiceflow", level: 90 }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="text-neon-purple">Expertise</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills across different domains of web development and AI automation.
          </p>
        </div>

        <div className="grid md:grid-columns-3 gap-12">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass border-white/5"
            >
              <h3 className="text-xl font-bold mb-8 text-neon-blue uppercase tracking-widest text-center">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      <span className="text-xs font-bold text-neon-purple">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-neon-blue)_0%,_transparent_70%)] blur-[120px]" />
      </div>
    </section>
  );
}
