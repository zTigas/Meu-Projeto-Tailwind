import { Header } from "./components/Header";
import { Button } from "./components/Button";
import { Calendar } from "./components/Calendar";
import { Testimonials } from "./components/Testimonials";

function App() {
  return (
    <div className="min-h-screen bg-brand-dark font-sans text-brand-text selection:bg-brand-blue/30">
      <Header />

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center">
        
        {/* SEÇÃO HERO (Aulas 3, 4, 7, 8) */}
        <div className="text-center mb-24 max-w-3xl">
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter">
            QUE DIA <span className="text-brand-blue">É HOJE?</span>
          </h1>
          <p className="text-lg md:text-xl opacity-60 mb-10 font-light">
            Deixe salvo aqui seus compromissos para não esquecer de realiza-los.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="primary">Explorar Agora</Button>
            <Button variant="secondary">Saiba Mais</Button>
          </div>
        </div>

        {/* CALENDÁRIO (Aula 10) */}
        <div className="w-full flex justify-center mb-20">
          <Calendar />
        </div>

        {/* TESTEMUNHAS (Aula 11) - A peça final */}
        <Testimonials />

      </main>

      <footer className="py-12 border-t border-white/5 w-full text-center opacity-30 text-xs tracking-widest uppercase">
        Senai: Curso do Projeto DoaSync • Relatório Finalizado • 06/04/2026
      </footer>
    </div>
  );
}

export default App;