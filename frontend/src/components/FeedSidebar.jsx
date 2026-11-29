import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, ChevronRight } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PREFS } from '../utils/format.js';
import Avatar from './Avatar.jsx';
import Recommendations from './Recommendations.jsx';
import Anuncio from './Anuncio.jsx';

const DICAS = [
  'Protetor solar no topo da cabeça não é vaidade, é sobrevivência. 🧴',
  'Careca molhada brilha 37% mais. Fonte: confia. 💧',
  'Boné é opcional. Ofuscar os outros é um direito. 😎',
  'Hidratante na cúpula = reflexo HD. ✨',
  'Vento na nuca é o cafuné da natureza. 🌬️',
];

// Cartão com o resumo do meu perfil (coluna da direita do feed)
function MeuCartao() {
  const { user } = useAuth();
  const [perfil, setPerfil] = useState(null);
  useEffect(() => { api(`/users/${user.id}`).then(setPerfil).catch(() => {}); }, [user.id]);
  const pref = PREFS[user.shave_preference];

  return (
    <section className="card !p-0 overflow-hidden">
      <div className="h-16 capa-ouro" />
      <div className="px-4 pb-4 -mt-8">
        <Link to={`/perfil/${user.id}`} className="inline-block"><Avatar user={user} size={60} ring /></Link>
        <Link to={`/perfil/${user.id}`} className="block font-display font-bold text-lg leading-tight mt-1 hover:underline">{user.name}</Link>
        <p className="text-xs text-careca/60">{pref ? `${pref.emoji} Time ${pref.label.toLowerCase()}` : 'Ainda escolhendo a lâmina'} · brilho {user.shine_level ?? '?'}/10</p>
        <div className="grid grid-cols-2 gap-2 mt-3 text-center">
          <Link to={`/perfil/${user.id}`} className="rounded-2xl bg-careca/[0.04] py-2 hover:bg-careca/[0.08] transition">
            <b className="block text-lg font-display">{perfil?.followers ?? '–'}</b>
            <span className="text-xs text-careca/60">seguidores</span>
          </Link>
          <Link to={`/perfil/${user.id}`} className="rounded-2xl bg-careca/[0.04] py-2 hover:bg-careca/[0.08] transition">
            <b className="block text-lg font-display">{perfil?.following ?? '–'}</b>
            <span className="text-xs text-careca/60">seguindo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Top 3 da semana
function TopSemana() {
  const [top, setTop] = useState(null);
  useEffect(() => {
    api('/ranking?period=semana').then((d) => setTop(d.top.filter((u) => u.brilhos > 0).slice(0, 3))).catch(() => setTop([]));
  }, []);
  if (!top?.length) return null;
  const medalhas = ['🥇', '🥈', '🥉'];

  return (
    <section className="card">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-bold text-lg flex items-center gap-2"><Trophy size={18} className="text-brilho" /> Top da semana</h2>
        <Link to="/ranking" className="text-xs font-semibold text-careca/60 hover:text-careca flex items-center">ver tudo <ChevronRight size={14} /></Link>
      </div>
      <ol className="flex flex-col gap-1">
        {top.map((u, i) => (
          <motion.li key={u.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }}>
            <Link to={`/perfil/${u.id}`} className="flex items-center gap-3 rounded-2xl p-1.5 -mx-1.5 hover:bg-careca/[0.04] transition">
              <span className="text-xl w-6 text-center">{medalhas[i]}</span>
              <Avatar user={u} size={36} />
              <span className="flex-1 min-w-0 font-semibold text-sm truncate">{u.name}</span>
              <span className="text-xs font-bold rounded-full bg-brilho/15 text-brilho-escuro dark:text-brilho px-2 py-1">✨ {u.brilhos}</span>
            </Link>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export default function FeedSidebar({ anuncio }) {
  const [dica] = useState(() => DICAS[Math.floor(Math.random() * DICAS.length)]);
  return (
    <div className="flex flex-col gap-4">
      <MeuCartao />
      <TopSemana />
      <Recommendations />
      {anuncio && <Anuncio anuncio={anuncio} variante="lateral" />}
      <section className="rounded-3xl p-4 tinta-fixa bg-noite text-luz relative overflow-hidden reflexo">
        <span className="absolute -right-3 -top-3 text-6xl opacity-20 rotate-12" aria-hidden="true">💡</span>
        <p className="text-xs uppercase tracking-wider text-brilho font-bold mb-1">Dica do dia</p>
        <p className="text-sm leading-relaxed">{dica}</p>
      </section>
      <p className="text-xs text-careca/40 px-2">baldUp © {new Date().getFullYear()} · feito com brilho e zero fios ✨</p>
    </div>
  );
}
