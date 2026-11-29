import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../assets/logo.svg';

const FRASES = [
  '“Entrei careca, saí careca. Mas saí com 40 seguidores.” — Seu Lustroso',
  '“Finalmente uma rede onde ninguém me manda foto de shampoo.” — Dona Calvina',
  '“Meu nível de brilho subiu pra 10 depois da primeira semana.” — Bruno Reflexo',
  '“Achei meu grupo da navalha em 2 minutos.” — Cleiton Testa-de-Espelho',
];
const FLUTUANTES = [
  { e: '✨', x: '12%', y: '18%', d: 0 },
  { e: '🪒', x: '78%', y: '14%', d: 0.6 },
  { e: '😎', x: '84%', y: '62%', d: 1.2 },
  { e: '🧴', x: '12%', y: '58%', d: 1.8 },
  { e: '🌬️', x: '70%', y: '36%', d: 0.9 },
];

// Tela dividida para entrar/cadastrar: painel preto com brilho à esquerda, formulário à direita
export default function AuthLayout({ children }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % FRASES.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-6 items-stretch max-w-5xl mx-auto min-h-[calc(100vh-10rem)] lg:py-6">
      <aside className="tinta-fixa hidden lg:flex relative overflow-hidden rounded-[2rem] bg-noite text-luz p-10 flex-col justify-between">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-brilho/35 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-brilho/20 blur-3xl" aria-hidden="true" />
        {FLUTUANTES.map((f) => (
          <motion.span key={f.e} className="absolute text-3xl" style={{ left: f.x, top: f.y }} aria-hidden="true"
            animate={{ y: [0, -14, 0], rotate: [0, 10, -6, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: f.d }}>
            {f.e}
          </motion.span>
        ))}

        <p className="relative font-display font-extrabold text-2xl">bald<span className="titulo-ouro">Up</span></p>

        <div className="relative grid place-items-center">
          <motion.div className="absolute w-56 h-56 rounded-full bg-anel opacity-40 blur-2xl" animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }} aria-hidden="true" />
          <motion.img src={logo} alt="" className="relative w-44 h-44 drop-shadow-[0_20px_40px_rgba(245,183,0,0.5)]"
            animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
        </div>

        <div className="relative">
          <h2 className="text-3xl font-extrabold leading-tight mb-3">A rede social que <span className="titulo-ouro">brilha</span>.</h2>
          <div className="h-16">
            <AnimatePresence mode="wait">
              <motion.p key={i} className="text-luz/70 text-sm leading-relaxed"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                {FRASES[i]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </aside>

      <motion.section className="card !p-8 sm:!p-10 self-center w-full max-w-md mx-auto lg:max-w-none"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 24 }}>
        <img src={logo} alt="" className="w-14 h-14 mb-4 lg:hidden" />
        {children}
      </motion.section>
    </div>
  );
}
