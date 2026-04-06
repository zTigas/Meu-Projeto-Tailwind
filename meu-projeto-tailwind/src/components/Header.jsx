import { Button } from "./Button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-brand-dark/80 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-black text-white">CALEN<span className="text-brand-blue">DÁRIO</span></div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-brand-text">
          <a href="#" className="hover:text-brand-blue transition-colors">Dashboard</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Calendário</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Configurações</a>
        </nav>
        <Button variant="primary">Entrar</Button>
      </div>
    </header>
  );
}