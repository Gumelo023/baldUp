import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { timeAgo } from '../utils/format.js';
import Avatar from './Avatar.jsx';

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
    <div className="mt-3 pt-3 border-t-2 border-dashed border-careca/20 flex flex-col gap-3">
      {comments === null && <p className="text-sm text-careca/60">Carregando...</p>}
      {comments?.length === 0 && <p className="text-sm text-careca/60">Nenhum comentário. Seja o primeiro a brilhar!</p>}
      {comments?.map((c) => (
        <div key={c.id} className="flex gap-2 text-sm">
          <Avatar user={c} size={28} />
          <div className="bg-creme rounded-xl px-3 py-2 flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <Link to={`/perfil/${c.author_id}`} className="font-semibold hover:underline">{c.author_name}</Link>
              <span className="text-xs text-careca/50">{timeAgo(c.created_at)}</span>
              {(c.author_id === user.id || isAdmin) && (
                <button onClick={() => remove(c.id)} className="ml-auto text-xs text-careca/50 hover:text-red-600">apagar</button>
              )}
            </div>
            <p className="break-words whitespace-pre-line">{c.content}</p>
          </div>
        </div>
      ))}
      <form onSubmit={send} className="flex gap-2">
        <input className="input !py-1.5 text-sm" placeholder="Escreva um comentário..." maxLength={1000}
          value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn-brilho !px-4 !py-1.5 text-sm" disabled={!text.trim()}>Enviar</button>
      </form>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </div>
  );
}
