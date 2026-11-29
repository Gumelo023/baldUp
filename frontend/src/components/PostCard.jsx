import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MessageCircle, MoreHorizontal, Smile, Trash2, Flag, Share2 } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { REACTIONS, timeAgo } from '../utils/format.js';
import { brilhar, confeteEmoji } from '../utils/efeitos.js';
import Avatar from './Avatar.jsx';
import Comments from './Comments.jsx';
import ReportButton from './ReportButton.jsx';

// Número que "rola" quando muda
function Contador({ valor, className = '' }) {
  return (
    <span className={`relative inline-flex overflow-hidden tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={valor} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
          {valor}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function PostCard({ post: initial, onDeleted }) {
  const { user, isAdmin } = useAuth();
  const [post, setPost] = useState(initial);
  const [showComments, setShowComments] = useState(false);
  const [menu, setMenu] = useState(false);
  const [denunciando, setDenunciando] = useState(false);
  const [picker, setPicker] = useState(false);
  const [coracao, setCoracao] = useState(0); // coração gigante do toque duplo
  const [expandido, setExpandido] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const likeBtn = useRef(null);
  const pickerTimer = useRef(null);
  const menuRef = useRef(null);
  const mine = post.author_id === user.id;

  useEffect(() => {
    if (!menu) return;
    const fora = (e) => { if (!menuRef.current?.contains(e.target)) setMenu(false); };
    document.addEventListener('mousedown', fora);
    return () => document.removeEventListener('mousedown', fora);
  }, [menu]);

  async function like() {
    const vaiCurtir = !post.liked_by_me;
    if (vaiCurtir) brilhar(likeBtn.current);
    // Atualiza na hora e confirma com o servidor
    setPost((p) => ({ ...p, liked_by_me: !p.liked_by_me, likes: p.likes + (p.liked_by_me ? -1 : 1) }));
    try {
      const r = await api(`/posts/${post.id}/like`, { method: 'POST' });
      setPost((p) => ({ ...p, liked_by_me: r.liked, likes: r.likes }));
    } catch {
      setPost((p) => ({ ...p, liked_by_me: initial.liked_by_me, likes: initial.likes }));
    }
  }

  // Toque duplo na foto = curtir (estilo Instagram)
  function toqueDuplo() {
    setCoracao(Date.now());
    if (!post.liked_by_me) like();
  }

  async function react(r, e) {
    setPicker(false);
    porHover.current = false;
    if (post.my_reaction !== r.type) confeteEmoji(e.currentTarget, r.emoji);
    // Atualiza na hora (uma reação por pessoa)
    setPost((p) => {
      const reactions = { ...(p.reactions || {}) };
      if (p.my_reaction) reactions[p.my_reaction] = Math.max(0, (reactions[p.my_reaction] || 1) - 1);
      const nova = p.my_reaction === r.type ? null : r.type;
      if (nova) reactions[nova] = (reactions[nova] || 0) + 1;
      return { ...p, reactions, my_reaction: nova };
    });
    try {
      const res = await api(`/posts/${post.id}/react`, { method: 'POST', body: { type: r.type } });
      setPost((p) => ({ ...p, ...res }));
    } catch { /* mantém o otimista */ }
  }

  async function remove() {
    setMenu(false);
    if (!window.confirm('Apagar esse post?')) return;
    await api(`/posts/${post.id}`, { method: 'DELETE' });
    onDeleted?.(post.id);
  }

  async function compartilhar() {
    const texto = `${post.author_name} no baldUp: "${(post.content || '').slice(0, 120)}" ✨`;
    try {
      if (navigator.share) await navigator.share({ title: 'baldUp', text: texto, url: window.location.origin });
      else { await navigator.clipboard.writeText(`${texto} ${window.location.origin}`); setCopiado(true); setTimeout(() => setCopiado(false), 1800); }
    } catch { /* cancelou */ }
  }

  const porHover = useRef(false);
  const abrirPicker = () => {
    clearTimeout(pickerTimer.current);
    if (!picker) porHover.current = true;
    setPicker(true);
  };
  // No computador o hover já abre; o clique seguinte não deve fechar na cara da pessoa
  const clicarReagir = () => {
    if (porHover.current) { porHover.current = false; setPicker(true); return; }
    setPicker((v) => !v);
  };
  const fecharPicker = () => { pickerTimer.current = setTimeout(() => { porHover.current = false; setPicker(false); }, 250); };

  const totalReacoes = Object.values(post.reactions || {}).reduce((a, b) => a + b, 0);
  const topReacoes = REACTIONS.filter((r) => post.reactions?.[r.type] > 0)
    .sort((a, b) => post.reactions[b.type] - post.reactions[a.type]).slice(0, 3);
  const minha = REACTIONS.find((r) => r.type === post.my_reaction);
  const longo = (post.content || '').length > 280;

  return (
    <motion.article layout="position" className="card !p-0 overflow-visible"
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <header className="flex items-center gap-3 px-4 pt-4 pb-3">
        <Link to={`/perfil/${post.author_id}`}><Avatar user={post} size={42} ring /></Link>
        <div className="min-w-0 flex-1">
          <Link to={`/perfil/${post.author_id}`} className="font-semibold leading-tight hover:underline block truncate">{post.author_name}</Link>
          <p className="text-xs text-careca/50">{timeAgo(post.created_at)}{post.group_id ? ' · no grupo' : ''}</p>
        </div>
        <div className="relative" ref={menuRef}>
          <button onClick={() => setMenu((m) => !m)} aria-label="Mais opções" aria-expanded={menu}
            className="w-9 h-9 grid place-items-center rounded-full text-careca/60 hover:bg-careca/[0.06] hover:text-careca transition">
            <MoreHorizontal size={20} />
          </button>
          <AnimatePresence>
            {menu && (
              <motion.div initial={{ opacity: 0, scale: 0.9, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                className="absolute right-0 top-10 z-20 w-48 card !p-1.5 !rounded-2xl !shadow-flutua origin-top-right">
                <button onClick={() => { setMenu(false); compartilhar(); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-careca/[0.06]">
                  <Share2 size={16} /> Compartilhar
                </button>
                {(mine || isAdmin) && (
                  <button onClick={remove} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-500/10">
                    <Trash2 size={16} /> Apagar post
                  </button>
                )}
                {!mine && (
                  <button onClick={() => { setMenu(false); setDenunciando(true); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-careca/[0.06]">
                    <Flag size={16} /> Denunciar
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {denunciando && (
        <div className="px-4 pb-3">
          <ReportButton type="post" id={post.id} comecarAberto onFechar={() => setDenunciando(false)} />
        </div>
      )}

      {post.content && (
        <div className="px-4 pb-3">
          <p className={`whitespace-pre-line break-words leading-relaxed ${!post.image_url && post.content.length < 90 ? 'text-xl font-medium' : ''} ${longo && !expandido ? 'line-clamp-5' : ''}`}>
            {post.content}
          </p>
          {longo && (
            <button onClick={() => setExpandido((v) => !v)} className="text-sm font-semibold text-careca/60 hover:text-careca mt-1">
              {expandido ? 'ver menos' : '...ver mais'}
            </button>
          )}
        </div>
      )}

      {post.image_url && (
        <div className="relative bg-careca/[0.04] cursor-pointer select-none" onDoubleClick={toqueDuplo}>
          <img src={post.image_url} alt="" className="w-full max-h-[36rem] object-cover" loading="lazy" draggable={false} />
          <AnimatePresence>
            {coracao > 0 && (
              <motion.div key={coracao} className="absolute inset-0 grid place-items-center pointer-events-none"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onAnimationComplete={() => setTimeout(() => setCoracao(0), 500)}>
                <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: [0, 1.3, 1], rotate: [-20, 10, 0] }}
                  transition={{ duration: 0.5 }} className="drop-shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
                  <Heart size={110} fill="#F5B700" stroke="#fff" strokeWidth={1.2} />
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Resumo: reações e números */}
      {(totalReacoes > 0 || post.likes > 0 || post.comments > 0) && (
        <div className="flex items-center gap-2 px-4 pt-3 text-sm text-careca/60">
          {topReacoes.length > 0 && (
            <span className="flex items-center">
              <span className="flex -space-x-1.5">
                {topReacoes.map((r) => (
                  <span key={r.type} className="w-6 h-6 rounded-full bg-superficie ring-2 ring-superficie grid place-items-center text-sm shadow-duro-sm">{r.emoji}</span>
                ))}
              </span>
              <Contador valor={totalReacoes} className="ml-1.5" />
            </span>
          )}
          {post.likes > 0 && (
            <span className="flex items-center gap-1">
              {topReacoes.length > 0 && '·'} <Contador valor={post.likes} /> {post.likes === 1 ? 'brilho' : 'brilhos'}
            </span>
          )}
          {post.comments > 0 && (
            <button onClick={() => setShowComments((s) => !s)} className="ml-auto hover:underline">
              {post.comments} {post.comments === 1 ? 'comentário' : 'comentários'}
            </button>
          )}
        </div>
      )}

      {/* Ações */}
      <footer className="grid grid-cols-4 gap-1 px-2 py-2 mt-2 mx-2 border-t border-careca/[0.07] text-sm font-semibold">
        <motion.button ref={likeBtn} onClick={like} aria-pressed={post.liked_by_me} whileTap={{ scale: 0.85 }}
          className={`flex items-center justify-center gap-2 rounded-xl py-2 transition hover:bg-careca/[0.05] ${post.liked_by_me ? 'text-brilho-escuro dark:text-brilho' : 'text-careca/70'}`}>
          <motion.span key={post.liked_by_me ? 's' : 'n'} initial={{ scale: 0.4 }} animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 600, damping: 12 }} className="inline-grid">
            <Heart size={21} fill={post.liked_by_me ? '#F5B700' : 'none'} stroke={post.liked_by_me ? '#F5B700' : 'currentColor'} />
          </motion.span>
          <span className="hidden sm:inline">{post.liked_by_me ? 'Brilhou' : 'Brilhar'}</span>
        </motion.button>

        <button onClick={() => setShowComments((s) => !s)} aria-expanded={showComments}
          className={`flex items-center justify-center gap-2 rounded-xl py-2 transition hover:bg-careca/[0.05] ${showComments ? 'text-careca' : 'text-careca/70'}`}>
          <MessageCircle size={21} /> <span className="hidden sm:inline">Comentar</span>
        </button>

        <div className="relative" onMouseEnter={abrirPicker} onMouseLeave={fecharPicker}>
          <button onClick={clicarReagir} aria-expanded={picker} aria-label="Reagir"
            className={`w-full flex items-center justify-center gap-2 rounded-xl py-2 transition hover:bg-careca/[0.05] ${minha ? 'text-careca' : 'text-careca/70'}`}>
            {minha ? <span className="text-lg leading-none">{minha.emoji}</span> : <Smile size={21} />}
            <span className="hidden sm:inline">{minha ? minha.label : 'Reagir'}</span>
          </button>
          <AnimatePresence>
            {picker && (
              <motion.div role="menu"
                initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-30 flex gap-0.5 rounded-full bg-superficie p-1.5 shadow-flutua border border-careca/[0.08]">
                {REACTIONS.map((r, i) => (
                  <motion.button key={r.type} onClick={(e) => react(r, e)} title={r.label} aria-label={r.label}
                    aria-pressed={post.my_reaction === r.type}
                    initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: i * 0.03 } }}
                    whileHover={{ scale: 1.45, y: -8 }} whileTap={{ scale: 0.9 }}
                    className={`group/r relative w-11 h-11 grid place-items-center rounded-full text-[26px] ${post.my_reaction === r.type ? 'bg-brilho/25' : ''}`}>
                    {r.emoji}
                    <span className="pointer-events-none absolute -top-7 whitespace-nowrap rounded-full bg-noite text-luz text-[10px] font-semibold px-2 py-0.5 opacity-0 group-hover/r:opacity-100 transition">
                      {r.label}
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button onClick={compartilhar}
          className="flex items-center justify-center gap-2 rounded-xl py-2 text-careca/70 transition hover:bg-careca/[0.05]">
          <Share2 size={20} /> <span className="hidden sm:inline">{copiado ? 'Copiado!' : 'Enviar'}</span>
        </button>
      </footer>

      <AnimatePresence initial={false}>
        {showComments && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-4">
            <Comments postId={post.id} onCountChange={(n) => setPost((p) => ({ ...p, comments: n }))} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
