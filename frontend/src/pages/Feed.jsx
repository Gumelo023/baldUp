import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const load = () => api('/posts').then(setPosts).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function publish(e) {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await api('/posts', { method: 'POST', body: { content } });
      setContent('');
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_280px]">
      <section className="flex flex-col gap-4">
        <form onSubmit={publish} className="card flex flex-col gap-3">
          <textarea className="input min-h-24 resize-y" placeholder="O que está refletindo hoje?"
            value={content} onChange={(e) => setContent(e.target.value)} />
          <div className="flex justify-between items-center">
            <span className="text-sm text-careca/60">📷 Foto em breve</span>
            <button className="btn-brilho">Publicar</button>
          </div>
        </form>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {posts.length === 0 && !error && (
          <p className="text-center text-careca/60 py-10">Nenhum post ainda. Tá liso por aqui... 🥚</p>
        )}
        {posts.map((p) => <PostCard key={p.id} post={p} />)}
      </section>

      <aside className="card h-fit hidden md:block">
        <h2 className="font-bold text-lg mb-2">Carecas para seguir</h2>
        <p className="text-sm text-careca/60">Recomendações por preferência de raspagem em breve. 🪒</p>
      </aside>
    </div>
  );
}
