import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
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
      <div className="p-3 border-b-2 border-careca">
        <input className="input !py-2 text-sm" placeholder="🔍 Nova conversa: buscar careca..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <ul className="overflow-y-auto flex-1">
        {results.map((u) => (
          <li key={`s${u.id}`}>
            <button onClick={() => { setQ(''); navigate(`/chat/${u.id}`); }}
              className="w-full flex items-center gap-3 p-3 hover:bg-creme text-left">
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
              className={`flex items-center gap-3 p-3 border-b border-careca/10 ${Number(activeId) === c.user_id ? 'bg-brilho/30' : 'hover:bg-creme'}`}>
              <Avatar user={c} size={40} />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <span className="font-semibold truncate">{c.name}</span>
                  {c.last_at && <span className="text-xs text-careca/50 shrink-0">{timeAgo(c.last_at)}</span>}
                </div>
                <p className={`text-sm truncate ${c.unread ? 'font-semibold' : 'text-careca/60'}`}>
                  {c.last_sender_id === user.id && 'Você: '}{c.last_message || 'Diga oi! 👋'}
                </p>
              </div>
              {c.unread > 0 && <span className="bg-brilho text-xs font-bold rounded-full px-2 py-0.5">{c.unread}</span>}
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
      <header className="flex items-center gap-3 p-3 border-b-2 border-careca">
        <Link to="/chat" className="md:hidden text-xl px-1" aria-label="Voltar">←</Link>
        <Link to={`/perfil/${other.id}`} className="flex items-center gap-3 hover:underline">
          <Avatar user={other} size={36} />
          <span className="font-bold">{other.name}</span>
        </Link>
      </header>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 bg-creme/50">
        {messages.length === 0 && <p className="text-center text-sm text-careca/60 my-auto">Mande a primeira mensagem! ✨</p>}
        {messages.map((m) => {
          const mine = m.sender_id === me.id;
          return (
            <div key={m.id} className={`max-w-[80%] ${mine ? 'self-end' : 'self-start'}`}>
              <div className={`rounded-2xl px-3 py-2 border-2 border-careca break-words whitespace-pre-line
                ${mine ? 'bg-brilho rounded-br-sm' : 'bg-superficie rounded-bl-sm'}`}>
                {m.content}
              </div>
              <p className={`text-[10px] text-careca/50 mt-0.5 ${mine ? 'text-right' : ''}`}>
                {new Date(m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          );
        })}
        <div ref={bottom} />
      </div>
      <form onSubmit={send} className="p-3 border-t-2 border-careca flex gap-2">
        <input className="input !py-2" placeholder="Escreva uma mensagem..." maxLength={2000} autoFocus
          value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn-brilho !px-4" disabled={!text.trim()}>Enviar</button>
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
    <div className="card !p-0 overflow-hidden grid md:grid-cols-[300px_1fr] h-[calc(100vh-10rem)] min-h-[420px]">
      <div className={`border-r-2 border-careca min-h-0 ${userId ? 'hidden md:block' : ''}`}>
        <ConversationList conversations={conversations} activeId={userId} />
      </div>
      <div className={`min-h-0 ${userId ? '' : 'hidden md:grid place-items-center'}`}>
        {userId
          ? <Conversation key={userId} userId={userId} onSent={loadConversations} />
          : <p className="text-careca/60 text-center p-6">Escolha uma conversa ou busque um careca. 💬</p>}
      </div>
    </div>
  );
}
