export default function Footer() {
  return (
    <footer className="h-12 bg-white border-t border-sky-100 flex items-center justify-between px-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
      <div>© {new Date().getFullYear()} RoamAI Inc.</div>
      <div className="hidden md:flex gap-6">
        <a href="#" className="hover:text-orange-500">Terms</a>
        <a href="#" className="hover:text-orange-500">Privacy</a>
        <a href="#" className="hover:text-orange-500">API Documentation</a>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
        AI Model: Roam-Gen v2.4
      </div>
    </footer>
  );
}
