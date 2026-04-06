export function Testimonials() {
  // Dados dos depoimentos (Poderiam vir de um banco de dados)
  const reviews = [
    {
      id: 1,
      name: "Alex Silva",
      role: "Dev Full Stack",
      text: "O sistema de calendário mudou minha produtividade. O design escuro é incrível!",
      avatar: "https://i.pravatar.cc/150?u=alex"
    },
    {
      id: 2,
      name: "Carlos Lima",
      role: "UI Designer",
      text: "A componentização com Tailwind v4 é muito rápida. O código fica muito limpo.",
      avatar: "https://i.pravatar.cc/150?u=beatriz"
    },
    {
      id: 3,
      name: "Beatriz Souza",
      role: "Gerente",
      text: "Excelente didática. O site funciona perfeitamente em qualquer tamanho de tela.",
      avatar: "https://i.pravatar.cc/150?u=carlos"
    }
  ];

  return (
    <section className="w-full max-w-6xl mt-24">
      <h2 className="text-3xl font-bold text-white text-center mb-12">
        Feedback dos <span className="text-brand-blue">Usuários</span>
      </h2>

      {/* Grid: 1 coluna no celular, 3 colunas no desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <div 
            key={review.id} 
            className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all hover:-translate-y-2 group"
          >
            <p className="text-brand-text opacity-70 italic mb-8">"{review.text}"</p>
            
            <div className="flex items-center gap-4">
              <img src={review.avatar} className="w-12 h-12 rounded-full border-2 border-brand-blue" alt="" />
              <div>
                <h4 className="text-white font-bold text-sm">{review.name}</h4>
                <p className="text-xs text-brand-blue">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}