import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SendHorizontal } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { timeAgo } from '../utils/format.js';
import Avatar from './Avatar.jsx';
import Loading from './Loading.jsx';

export default function Comments({ postId, onCountChange }) {
  const { user, isAdmin } = useAuth();
  const [comments, setComments] = useState(null);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/posts/${postId}/comments`).then(setComments).catch((e) => setError(e.message));
  }, [postId]);

  async function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const c = await api(`/posts/${postId}/comments`, { method: 'POST', body: { content: text } });
      const next = [...comments, c];
      setComments(next);
      onCountChange(next.length);
      setText('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    await api(`/posts/${postId}/comments/${id}`, { method: 'DELETE' });
    const next = comments.filter((c) => c.id !== id);
    setComments(next);
    onCountChange(next.length);
  }

  return (
    <div className="pt-2 pb-4 flex flex-col gap-3">
      {comments === null && <Loading small />}
      {comments?.length === 0 && <p className="text-sm text-careca/50 text-center">Nenhum comentário. Seja o primeiro a brilhar!</p>}
      <AnimatePresence initial={false}>
        {comments?.map((c) => (
          <motion.div key={c.id} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, height: 0 }}
            className="flex gap-2 text-sm group">
            <Link to={`/perfil/${c.author_id}`}><Avatar user={c} size={32} /></Link>
            <div className="min-w-0 flex-1">
              <div className="bg-careca/[0.05] rounded-2xl rounded-tl-md px-3.5 py-2 w-fit max-w-full">
                <Link to={`/perfil/${c.author_id}`} className="font-semibold hover:underline">{c.author_name}</Link>
                <p className="break-words whitespace-pre-line">{c.content}</p>
              </div>
              <div className="flex gap-3 px-2 mt-0.5 text-xs text-careca/50">
                <span>{timeAgo(c.created_at)}</span>
                {(c.author_id === user.id || isAdmin) && (
                  <button onClick={() => remove(c.id)} className="font-semibold hover:text-red-600">apagar</button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      <form onSubmit={send} className="flex gap-2 items-center">
        <Avatar user={user} size={32} />
        <div className="relative flex-1">
          <input className="input !rounded-full !py-2 !pr-11 text-sm" placeholder="Escreva um comentário..." maxLength={1000}
            value={text} onChange={(e) => setText(e.target.value)} />
          <button disabled={!text.trim()} aria-label="Enviar comentário"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 grid place-items-center rounded-full bg-ouro text-noite disabled:opacity-0 transition">
            <SendHorizontal size={16} />
          </button>
        </div>
      </form>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </div>
  );
}
