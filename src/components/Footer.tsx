export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
            AB.
          </span>
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Ahamed Bilal. All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-8">
          <a href="#" className="text-sm text-white/60 hover:text-neon-blue transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-white/60 hover:text-neon-blue transition-colors">Terms of Service</a>
          <a href="#" className="text-sm text-white/60 hover:text-neon-blue transition-colors">Cookie Policy</a>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-white/40">
          Built with <span className="text-neon-purple">❤</span> using React & Tailwind
        </div>
      </div>
    </footer>
  );
}
