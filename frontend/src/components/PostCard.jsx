import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { REACTIONS, timeAgo } from '../utils/format.js';
import Avatar from './Avatar.jsx';
import Comments from './Comments.jsx';
import ReportButton from './ReportButton.jsx';

export default function PostCard({ post: initial, onDeleted }) {
  const { user, isAdmin } = useAuth();
  const [post, setPost] = useState(initial);
  const [showComments, setShowComments] = useState(false);
  const [pop, setPop] = useState(null);
  const mine = post.author_id === user.id;

  async function like() {
    // Atualiza na hora e confirma com o servidor
    setPost((p) => ({ ...p, liked_by_me: !p.liked_by_me, likes: p.likes + (p.liked_by_me ? -1 : 1) }));
    try {
      const r = await api(`/posts/${post.id}/like`, { method: 'POST' });
      setPost((p) => ({ ...p, liked_by_me: r.liked, likes: r.likes }));
    } catch {
      setPost((p) => ({ ...p, liked_by_me: initial.liked_by_me, likes: initial.likes }));
    }
  }

  async function react(type) {
    setPop(type);
    setTimeout(() => setPop(null), 400);
    const r = await api(`/posts/${post.id}/react`, { method: 'POST', body: { type } });
    setPost((p) => ({ ...p, ...r }));
  }

  async function remove() {
    if (!window.confirm('Apagar esse post?')) return;
    await api(`/posts/${post.id}`, { method: 'DELETE' });
    onDeleted?.(post.id);
  }

  return (
    <article className="card">
      <header className="flex items-center gap-3 mb-3">
        <Link to={`/perfil/${post.author_id}`}><Avatar user={post} size={42} /></Link>
        <div className="min-w-0">
          <Link to={`/perfil/${post.author_id}`} className="font-semibold leading-tight hover:underline">{post.author_name}</Link>
          <p className="text-xs text-careca/60">{timeAgo(post.created_at)}</p>
        </div>
        <div className="ml-auto flex gap-3">
          {(mine || isAdmin) && (
            <button onClick={remove} className="text-xs text-careca/50 hover:text-red-600">apagar</button>
          )}
          {!mine && <ReportButton type="post" id={post.id} />}
        </div>
      </header>

      {post.content && <p className="whitespace-pre-line break-words mb-3">{post.content}</p>}
      {post.image_url && (
        <img src={post.image_url} alt="" className="rounded-xl border-2 border-careca w-full max-h-[32rem] object-cover mb-3" loading="lazy" />
      )}

      <footer className="flex flex-wrap items-center gap-2 text-sm">
        <button onClick={like} aria-pressed={post.liked_by_me}
          className={`btn !px-3 !py-1 border-2 border-careca ${post.liked_by_me ? 'bg-brilho' : 'hover:bg-creme'}`}>
          {post.liked_by_me ? '💛' : '🤍'} {post.likes}
        </button>
        <button onClick={() => setShowComments((s) => !s)}
          className={`btn !px-3 !py-1 border-2 border-careca ${showComments ? 'bg-creme' : 'hover:bg-creme'}`}>
          💬 {post.comments}
        </button>

        <div className="flex gap-1 ml-auto flex-wrap">
          {REACTIONS.map((r) => {
            const count = post.reactions?.[r.type] || 0;
            const active = post.my_reaction === r.type;
            return (
              <button key={r.type} title={r.label} onClick={() => react(r.type)} aria-pressed={active}
                className={`rounded-full px-2 py-0.5 flex items-center gap-1 transition border-2
                  ${active ? 'border-careca bg-brilho/40' : 'border-transparent hover:border-careca/30'}
                  ${pop === r.type ? 'scale-125' : ''}`}>
                <span className="text-lg">{r.emoji}</span>
                {count > 0 && <span className="text-xs font-semibold">{count}</span>}
              </button>
            );
          })}
        </div>
      </footer>

      {showComments && (
        <Comments postId={post.id} onCountChange={(n) => setPost((p) => ({ ...p, comments: n }))} />
      )}
    </article>
  );
}
