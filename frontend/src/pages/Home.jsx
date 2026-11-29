import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Sparkles, Trophy, Users, Scissors } from 'lucide-react';
import logo from '../assets/logo.svg';
import { REACTIONS } from '../utils/format.js';

const features = [
  { icon: Scissors, title: 'Gillete, maquininha ou navalha?', text: 'Encontre carecas com a mesma filosofia de raspagem e siga a galera certa.' },
  { icon: Sparkles, title: 'Nível de brilho', text: 'Mostre o quão polida está sua cúpula. De 1 a 10 (ou 11, se você passar cera).' },
  { icon: Users, title: 'Comunidades', text: 'Grupos para trocar dicas de protetor solar e piadas sobre vento na nuca.' },
  { icon: Trophy, title: 'Ranking e selos', text: 'Cada curtida vale um brilho. Suba no pódio e colecione conquistas.' },
];

const PALAVRAS = ['brilha', 'reluz', 'ofusca', 'reflete'];

// Post de mentirinha que flutua no topo da página
function PostDemo() {
  const [curtido, setCurtido] = useState(false);
  const [n, setN] = useState(41);
  return (
    <motion.div className="card w-full max-w-sm !p-0 overflow-hidden !shadow-flutua"
      initial={{ opacity: 0, y: 40, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 2 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 120, damping: 16 }} whileHover={{ rotate: 0, scale: 1.02 }}>
      <div className="flex items-center gap-3 p-4">
        <div className="w-11 h-11 rounded-full bg-anel p-[2px]"><div className="w-full h-full rounded-full bg-superficie p-[2px]"><img src="/seed/avatars/lustroso.svg" alt="" className="rounded-full w-full h-full bg-ouro" /></div></div>
        <div>
          <p className="font-semibold leading-tight">Seu Lustroso</p>
          <p className="text-xs text-careca/50">agora · 🔪 time navalha</p>
        </div>
      </div>
      <p className="px-4 pb-3">Acordei tão brilhante que o despertador desligou sozinho com medo. ☀️</p>
      <img src="/seed/posts/praia.svg" alt="" className="h-44 w-full object-cover bg-ouro" />
      <div className="flex items-center gap-4 p-4 text-sm font-semibold">
        <motion.button whileTap={{ scale: 0.8 }} onClick={() => { setCurtido(!curtido); setN(n + (curtido ? -1 : 1)); }}
          className={`flex items-center gap-1.5 ${curtido ? 'text-brilho-escuro' : 'text-careca/70'}`} aria-label="Curtir demo">
          <Heart size={20} fill={curtido ? '#F5B700' : 'none'} stroke={curtido ? '#F5B700' : 'currentColor'} /> {n}
        </motion.button>
        <span className="flex items-center gap-1.5 text-careca/70"><MessageCircle size={20} /> 12</span>
        <span className="ml-auto flex gap-0.5">{REACTIONS.slice(0, 4).map((r) => <span key={r.type}>{r.emoji}</span>)}</span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setP((x) => (x + 1) % PALAVRAS.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col gap-20 py-6 md:py-12">
      <section className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div className="text-center lg:text-left">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-brilho/15 text-brilho-escuro dark:text-brilho px-4 py-1.5 text-sm font-semibold mb-5">
            <span className="animate-reluz">✦</span> A rede social dos carecas com orgulho
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold leading-[0.95] tracking-tight">
            A rede social que{' '}
            <span className="relative inline-block min-w-[4ch]">
              <motion.span key={p} className="titulo-ouro inline-block"
                initial={{ y: 30, opacity: 0, rotateX: -60 }} animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
                {PALAVRAS[p]}
              </motion.span>
            </span>.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-careca/70">
            Compartilhe, curta, reaja e encontre gente que entende o que é passar protetor solar no topo da cabeça.
            Cabelo não é requisito. Muito pelo contrário. 😄
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Link to="/cadastro" className="btn-brilho text-lg !px-8 !py-3.5">Quero brilhar ✨</Link>
            <Link to="/entrar" className="btn-ghost text-lg !px-8 !py-3.5">Já tenho conta</Link>
          </motion.div>
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start text-sm text-careca/60">
            <div className="flex -space-x-2">
              {['lustroso', 'calvina', 'reflexo', 'katia'].map((a) => (
                <img key={a} src={`/seed/avatars/${a}.svg`} alt="" className="w-8 h-8 rounded-full bg-ouro ring-2 ring-creme"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              ))}
            </div>
            <span>+ de mil reflexos por dia (estimativa da careca)</span>
          </div>
        </div>

        <div className="relative grid place-items-center">
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-brilho/30 blur-3xl" aria-hidden="true" />
          <PostDemo />
          {[
            { e: '😎', c: 'left-2 top-6' }, { e: '✨', c: 'right-4 top-0' }, { e: '🪞', c: 'right-0 bottom-10' }, { e: '🌬️', c: 'left-6 bottom-2' },
          ].map((f, i) => (
            <motion.span key={f.e} className={`absolute ${f.c} text-4xl select-none hidden sm:block`} aria-hidden="true"
              initial={{ scale: 0 }} animate={{ scale: 1, y: [0, -12, 0] }}
              transition={{ scale: { delay: 0.6 + i * 0.1 }, y: { duration: 3 + i * 0.4, repeat: Infinity } }}>
              {f.e}
            </motion.span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">Tudo que uma careca precisa</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div key={f.title} className="card group reflexo"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }}>
              <div className="w-12 h-12 rounded-2xl bg-ouro text-noite grid place-items-center mb-4 shadow-botao transition group-hover:rotate-6 group-hover:scale-110">
                <f.icon size={24} />
              </div>
              <h3 className="font-bold text-lg mb-1 leading-tight">{f.title}</h3>
              <p className="text-sm text-careca/65">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section className="tinta-fixa rounded-[2rem] bg-noite text-luz p-8 md:p-14 text-center relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
        <div className="absolute inset-x-0 -top-32 mx-auto w-[32rem] h-64 rounded-full bg-brilho/30 blur-3xl" aria-hidden="true" />
        <h2 className="relative text-3xl md:text-5xl font-extrabold leading-tight">Pronto pra ofuscar a timeline?</h2>
        <p className="relative text-luz/70 mt-3 mb-7">Leva 30 segundos. Menos que passar protetor solar.</p>
        <Link to="/cadastro" className="btn-brilho text-lg !px-10 !py-3.5 relative">Criar minha conta</Link>
      </motion.section>
    </div>
  );
}
