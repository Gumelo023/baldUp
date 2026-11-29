import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCompose } from '../context/ComposeContext.jsx';
import { REACTIONS, timeAgo } from '../utils/format.js';
import { confeteEmoji } from '../utils/efeitos.js';
import Avatar from './Avatar.jsx';

// "Brilhos do dia": destaques estilo stories feitos com os posts mais recentes de cada careca.
// Não precisa de tabela nova: usa os posts do feed. O "já vi" fica salvo no navegador.
const CHAVE = 'baldup:destaques-vistos';
const DURACAO = 5000;

function lerVistos() {
  try { return new Set(JSON.parse(localStorage.getItem(CHAVE) || '[]')); } catch { return new Set(); }
}
function salvarVistos(set) {
  try { localStorage.setItem(CHAVE, JSON.stringify([...set].slice(-300))); } catch { /* sem storage */ }
}

// Agrupa os posts por autor (até 4 por pessoa, do mais antigo pro mais novo)
function agrupar(posts, meuId) {
  const mapa = new Map();
  for (const p of posts) {
    if (p.author_id === meuId) continue;
    const g = mapa.get(p.author_id) || { id: p.author_id, name: p.author_name, avatar_url: p.author_avatar, posts: [] };
    if (g.posts.length < 4) g.posts.push(p);
    mapa.set(p.author_id, g);
  }
  return [...mapa.values()].slice(0, 15).map((g) => ({ ...g, posts: [...g.posts].reverse() }));
}

export default function Stories({ posts }) {
  const { user } = useAuth();
  const abrirCompose = useCompose();
  const [vistos, setVistos] = useState(lerVistos);
  const [aberto, setAberto] = useState(null); // índice do autor
  const trilho = useRef(null);

  const grupos = useMemo(() => {
    const g = agrupar(posts || [], user.id);
    const visto = (x) => x.posts.every((p) => vistos.has(p.id));
    // Não vistos primeiro, mantendo a ordem do feed
    return [...g.filter((x) => !visto(x)), ...g.filter(visto)];
  }, [posts, user.id, vistos]);

  const marcarVisto = useCallback((id) => {
    setVistos((v) => {
      if (v.has(id)) return v;
      const n = new Set(v).add(id);
      salvarVistos(n);
      return n;
    });
  }, []);

  const rolar = (dir) => trilho.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  if (!posts) {
    return (
      <div className="card !py-3 flex gap-4 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="flex flex-col items-center gap-2 shrink-0">
            <div className="w-[68px] h-[68px] rounded-full bg-careca/[0.07] animate-pulse" />
            <div className="w-12 h-2 rounded bg-careca/[0.07] animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className="card !py-3 !px-2 relative group/trilho" aria-label="Brilhos do dia">
      <div ref={trilho} className="flex gap-3 overflow-x-auto sem-barra px-2 scroll-smooth">
        <button onClick={abrirCompose} className="flex flex-col items-center gap-1.5 shrink-0 w-[76px]">
          <div className="relative">
            <Avatar user={user} size={64} ring="visto" />
            <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-ouro text-noite grid place-items-center ring-[3px] ring-superficie">
              <Plus size={14} strokeWidth={3} />
            </span>
          </div>
          <span className="text-xs font-medium truncate w-full text-center">Seu brilho</span>
        </button>

        {grupos.map((g, i) => {
          const tudoVisto = g.posts.every((p) => vistos.has(p.id));
          return (
            <motion.button key={g.id} onClick={() => setAberto(i)}
              initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i, 10) * 0.04, type: 'spring', stiffness: 400, damping: 22 }}
              whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }}
              className="flex flex-col items-center gap-1.5 shrink-0 w-[76px]">
              <Avatar user={g} size={64} ring={tudoVisto ? 'visto' : true} gira={!tudoVisto} />
              <span className={`text-xs truncate w-full text-center ${tudoVisto ? 'text-careca/50' : 'font-semibold'}`}>
                {g.name.split(' ')[0]}
              </span>
            </motion.button>
          );
        })}
      </div>

      {grupos.length > 5 && (
        <>
          <button onClick={() => rolar(-1)} aria-label="Voltar destaques"
            className="hidden md:grid absolute left-1 top-9 w-8 h-8 place-items-center rounded-full bg-superficie shadow-flutua opacity-0 group-hover/trilho:opacity-100 transition">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => rolar(1)} aria-label="Mais destaques"
            className="hidden md:grid absolute right-1 top-9 w-8 h-8 place-items-center rounded-full bg-superficie shadow-flutua opacity-0 group-hover/trilho:opacity-100 transition">
            <ChevronRight size={18} />
          </button>
        </>
      )}

      <AnimatePresence>
        {aberto !== null && grupos[aberto] && (
          <StoryViewer grupos={grupos} inicio={aberto} vistos={vistos}
            onVisto={marcarVisto} onClose={() => setAberto(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function StoryViewer({ grupos, inicio, vistos, onVisto, onClose }) {
  // Congela a ordem enquanto o visualizador está aberto
  const [lista] = useState(grupos);
  const [autor, setAutor] = useState(inicio);
  const [idx, setIdx] = useState(() => Math.max(0, lista[inicio].posts.findIndex((p) => !vistos.has(p.id))));
  const [pausado, setPausado] = useState(false);
  const [progresso, setProgresso] = useState(0);
  const [reacoes, setReacoes] = useState({});
  const g = lista[autor];
  const post = g.posts[idx];

  const proximo = useCallback(() => {
    setProgresso(0);
    if (idx < g.posts.length - 1) setIdx(idx + 1);
    else if (autor < lista.length - 1) { setAutor(autor + 1); setIdx(0); }
    else onClose();
  }, [idx, autor, g.posts.length, lista.length, onClose]);

  const anterior = useCallback(() => {
    setProgresso(0);
    if (idx > 0) setIdx(idx - 1);
    else if (autor > 0) { setAutor(autor - 1); setIdx(lista[autor - 1].posts.length - 1); }
  }, [idx, autor, lista]);

  useEffect(() => { onVisto(post.id); }, [post.id, onVisto]);

  // Barra de tempo
  useEffect(() => {
    if (pausado) return;
    const passo = 50;
    const t = setInterval(() => setProgresso((p) => p + passo / DURACAO), passo);
    return () => clearInterval(t);
  }, [pausado, post.id]);
  useEffect(() => { if (progresso >= 1) proximo(); }, [progresso, proximo]);

  // Teclado e bloqueio da rolagem
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') proximo();
      if (e.key === 'ArrowLeft') anterior();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [proximo, anterior, onClose]);

  async function reagir(r, e) {
    confeteEmoji(e.currentTarget, r.emoji);
    setReacoes((x) => ({ ...x, [post.id]: x[post.id] === r.type ? null : r.type }));
    try {
      const res = await api(`/posts/${post.id}/react`, { method: 'POST', body: { type: r.type } });
      setReacoes((x) => ({ ...x, [post.id]: res.my_reaction }));
    } catch { /* tudo bem, é só um destaque */ }
  }
  const minhaReacao = post.id in reacoes ? reacoes[post.id] : post.my_reaction;

  return (
    <motion.div className="fixed inset-0 z-[80] bg-noite/95 backdrop-blur-md grid place-items-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button onClick={onClose} aria-label="Fechar destaques"
        className="absolute top-4 right-4 z-10 w-10 h-10 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <X size={22} />
      </button>
      <button onClick={anterior} aria-label="Anterior" className="hidden md:grid absolute left-[calc(50%-260px)] w-10 h-10 place-items-center rounded-full bg-white/90 text-noite disabled:opacity-0" disabled={autor === 0 && idx === 0}>
        <ChevronLeft />
      </button>
      <button onClick={proximo} aria-label="Próximo" className="hidden md:grid absolute right-[calc(50%-260px)] w-10 h-10 place-items-center rounded-full bg-white/90 text-noite">
        <ChevronRight />
      </button>

      <motion.div key={g.id}
        initial={{ scale: 0.9, opacity: 0, rotateY: 25 }} animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="relative w-full h-full sm:w-[400px] sm:h-[min(88vh,720px)] sm:rounded-3xl overflow-hidden bg-noite text-white select-none"
        onPointerDown={() => setPausado(true)} onPointerUp={() => setPausado(false)} onPointerLeave={() => setPausado(false)}>

        {/* Conteúdo */}
        <AnimatePresence mode="wait">
          <motion.div key={post.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}>
            {post.image_url ? (
              <>
                <img src={post.image_url} alt="" className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-50" />
                <img src={post.image_url} alt="" className="absolute inset-0 w-full h-full object-contain" />
                {post.content && (
                  <p className="absolute bottom-28 inset-x-4 text-center text-lg font-semibold bg-noite/50 backdrop-blur rounded-2xl px-4 py-3 line-clamp-5">
                    {post.content}
                  </p>
                )}
              </>
            ) : (
              <div className="absolute inset-0 capa-ouro grid place-items-center p-8">
                <p className="font-display font-extrabold text-noite text-center text-3xl leading-tight drop-shadow-[0_2px_0_rgba(255,255,255,0.4)] line-clamp-[10] break-words">
                  {post.content}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Toque: esquerda volta, direita avança */}
        <button aria-hidden="true" tabIndex={-1} className="absolute left-0 top-16 bottom-28 w-1/3" onClick={anterior} />
        <button aria-hidden="true" tabIndex={-1} className="absolute right-0 top-16 bottom-28 w-2/3" onClick={proximo} />

        {/* Barras de progresso + autor */}
        <div className="absolute top-0 inset-x-0 p-3 bg-gradient-to-b from-noite/70 to-transparent">
          <div className="flex gap-1">
            {g.posts.map((p, i) => (
              <div key={p.id} className="h-[3px] flex-1 rounded-full bg-white/30 overflow-hidden">
                <div className="h-full bg-white" style={{ width: `${i < idx ? 100 : i === idx ? Math.min(progresso, 1) * 100 : 0}%` }} />
              </div>
            ))}
          </div>
          <Link to={`/perfil/${g.id}`} onClick={onClose} className="mt-3 flex items-center gap-2 w-fit">
            <Avatar user={g} size={34} className="ring-2 ring-brilho" />
            <span className="font-semibold text-sm drop-shadow">{g.name}</span>
            <span className="text-xs text-white/70">{timeAgo(post.created_at)}</span>
          </Link>
        </div>

        {/* Reações rápidas */}
        <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-noite/80 to-transparent">
          <p className="text-center text-xs text-white/70 mb-2">Reaja sem sair do destaque</p>
          <div className="flex justify-center gap-2">
            {REACTIONS.map((r) => (
              <motion.button key={r.type} onClick={(e) => reagir(r, e)} title={r.label} aria-label={r.label}
                aria-pressed={minhaReacao === r.type}
                whileHover={{ scale: 1.25, y: -4 }} whileTap={{ scale: 0.8 }}
                className={`w-12 h-12 rounded-full text-2xl grid place-items-center backdrop-blur transition
                  ${minhaReacao === r.type ? 'bg-brilho/90 ring-2 ring-white' : 'bg-white/15 hover:bg-white/25'}`}>
                {r.emoji}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
