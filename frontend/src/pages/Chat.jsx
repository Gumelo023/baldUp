import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Search, SendHorizontal, MessageCircleHeart } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { timeAgo } from '../utils/format.js';
import Avatar from '../components/Avatar.jsx';

const POLL_MS = 3000; // busca mensagens novas a cada 3 s

function ConversationList({ conversations, activeId }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!q.trim()) return setResults([]);
    const t = setTimeout(() => {
      api(`/users?q=${encodeURIComponent(q)}`).then((r) => setResults(r.filter((u) => u.id !== user.id)));
    }, 250);
    return () => clearTimeout(t);
  }, [q, user.id]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 pb-3">
        <h1 className="font-display font-extrabold text-2xl mb-3">Mensagens</h1>
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-careca/40" />
          <input className="input !rounded-full !py-2 !pl-10 text-sm" placeholder="Buscar careca para conversar..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <ul className="overflow-y-auto flex-1 px-2 pb-2">
        {results.map((u) => (
          <li key={`s${u.id}`}>
            <button onClick={() => { setQ(''); navigate(`/chat/${u.id}`); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-careca/[0.04] text-left">
              <Avatar user={u} size={36} />
              <span className="font-semibold">{u.name}</span>
            </button>
          </li>
        ))}
        {!q && conversations?.length === 0 && (
          <li className="p-4 text-sm text-careca/60">Nenhuma conversa ainda. Busque alguém acima para começar.</li>
        )}
        {!q && conversations?.map((c) => (
          <li key={c.id}>
            <Link to={`/chat/${c.user_id}`}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl transition ${Number(activeId) === c.user_id ? 'bg-brilho/15' : 'hover:bg-careca/[0.04]'}`}>
              <Avatar user={c} size={48} ring={c.unread > 0} />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <span className="font-semibold truncate">{c.name}</span>
                  {c.last_at && <span className="text-xs text-careca/50 shrink-0">{timeAgo(c.last_at)}</span>}
                </div>
                <p className={`text-sm truncate ${c.unread ? 'font-semibold' : 'text-careca/60'}`}>
                  {c.last_sender_id === user.id && 'Você: '}{c.last_message || 'Diga oi! 👋'}
                </p>
              </div>
              {c.unread > 0 && <span className="bg-ouro text-noite text-xs font-bold rounded-full min-w-[22px] h-[22px] px-1.5 grid place-items-center">{c.unread}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Conversation({ userId, onSent }) {
  const { user: me } = useAuth();
  const [other, setOther] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const bottom = useRef(null);
  const lastId = useRef(0);

  useEffect(() => {
    let alive = true;
    setOther(null);
    setMessages([]);
    setError('');
    lastId.current = 0;

    async function fetchNew() {
      try {
        const r = await api(`/chats/${userId}/messages?after=${lastId.current}`);
        if (!alive) return;
        setOther(r.user);
        if (r.messages.length) {
          lastId.current = r.messages[r.messages.length - 1].id;
          setMessages((m) => [...m, ...r.messages.filter((x) => !m.some((y) => y.id === x.id))]);
        }
      } catch (err) {
        if (alive) setError(err.message);
      }
    }
    fetchNew();
    const t = setInterval(fetchNew, POLL_MS);
    return () => { alive = false; clearInterval(t); };
  }, [userId]);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  async function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const content = text;
    setText('');
    try {
      const msg = await api(`/chats/${userId}/messages`, { method: 'POST', body: { content } });
      lastId.current = Math.max(lastId.current, msg.id);
      setMessages((m) => (m.some((x) => x.id === msg.id) ? m : [...m, msg]));
      onSent();
    } catch (err) {
      setText(content);
      setError(err.message);
    }
  }

  if (error && !other) return <p className="p-6 text-red-600">{error}</p>;
  if (!other) return <p className="p-6 text-careca/60">Abrindo conversa...</p>;

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center gap-3 px-4 py-3 border-b border-careca/[0.07] bg-superficie/80 backdrop-blur">
        <Link to="/chat" className="md:hidden w-9 h-9 grid place-items-center rounded-full hover:bg-careca/[0.06]" aria-label="Voltar"><ArrowLeft size={20} /></Link>
        <Link to={`/perfil/${other.id}`} className="flex items-center gap-3 group">
          <Avatar user={other} size={40} ring />
          <div>
            <span className="font-bold group-hover:underline block leading-tight">{other.name}</span>
            <span className="text-xs text-careca/50">ver perfil</span>
          </div>
        </Link>
      </header>
      <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1.5">
        {messages.length === 0 && (
          <div className="my-auto text-center">
            <Avatar user={other} size={88} ring className="mx-auto mb-3" />
            <p className="font-display font-bold text-xl">{other.name}</p>
            <p className="text-sm text-careca/60">Mande a primeira mensagem! ✨</p>
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((m, i) => {
            const mine = m.sender_id === me.id;
            const juntaComProxima = messages[i + 1]?.sender_id === m.sender_id;
            return (
              <motion.div key={m.id} layout initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className={`max-w-[78%] ${mine ? 'self-end origin-bottom-right' : 'self-start origin-bottom-left'} ${juntaComProxima ? '' : 'mb-2'}`}>
                <div className={`rounded-3xl px-4 py-2 break-words whitespace-pre-line
                  ${mine ? 'bg-ouro text-noite rounded-br-lg' : 'bg-careca/[0.07] rounded-bl-lg'}`}>
                  {m.content}
                </div>
                {!juntaComProxima && (
                  <p className={`text-[10px] text-careca/45 mt-0.5 px-2 ${mine ? 'text-right' : ''}`}>
                    {new Date(m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={bottom} />
      </div>
      <form onSubmit={send} className="p-3 border-t border-careca/[0.07] flex gap-2 items-center">
        <input className="input !rounded-full !py-2.5" placeholder="Escreva uma mensagem..." maxLength={2000} autoFocus
          value={text} onChange={(e) => setText(e.target.value)} />
        <motion.button whileTap={{ scale: 0.85, rotate: -15 }} className="btn-brilho !p-0 w-11 h-11 shrink-0" disabled={!text.trim()} aria-label="Enviar">
          <SendHorizontal size={18} />
        </motion.button>
      </form>
      {error && <p className="text-red-600 text-xs px-3 pb-2">{error}</p>}
    </div>
  );
}

export default function Chat() {
  const { userId } = useParams();
  const [conversations, setConversations] = useState(null);

  const loadConversations = () => api('/chats').then(setConversations).catch(() => setConversations([]));

  useEffect(() => {
    loadConversations();
    const t = setInterval(loadConversations, 10000);
    return () => clearInterval(t);
  }, [userId]);

  return (
    <div className="card !p-0 overflow-hidden grid md:grid-cols-[340px_1fr] h-[calc(100dvh-12.5rem)] md:h-[calc(100dvh-4rem)] min-h-[420px] max-w-5xl mx-auto">
      <div className={`border-r border-careca/[0.07] min-h-0 ${userId ? 'hidden md:block' : ''}`}>
        <ConversationList conversations={conversations} activeId={userId} />
      </div>
      <div className={`min-h-0 ${userId ? '' : 'hidden md:grid place-items-center'}`}>
        {userId
          ? <Conversation key={userId} userId={userId} onSent={loadConversations} />
          : (
            <div className="text-center p-6">
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
                className="w-24 h-24 rounded-full bg-ouro-suave ring-1 ring-brilho/30 grid place-items-center mx-auto mb-4">
                <MessageCircleHeart size={44} className="text-brilho-escuro dark:text-brilho" />
              </motion.div>
              <p className="font-display font-bold text-xl">Suas mensagens</p>
              <p className="text-careca/60 text-sm">Escolha uma conversa ou busque um careca. 💬</p>
            </div>
          )}
      </div>
    </div>
  );
}
