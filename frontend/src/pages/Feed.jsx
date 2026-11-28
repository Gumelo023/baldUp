import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';
import PostComposer from '../components/PostComposer.jsx';
import Recommendations from '../components/Recommendations.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Feed() {
  const [posts, setPosts] = useState(null);
  const [tab, setTab] = useState('todos');
  const [error, setError] = useState('');

  useEffect(() => {
    setPosts(null);
    setError('');
    api(tab === 'seguindo' ? '/posts?following=1' : '/posts').then(setPosts).catch((e) => setError(e.message));
  }, [tab]);

  const tabClass = (t) => `px-4 py-1.5 rounded-full font-semibold ${tab === t ? 'bg-careca text-creme' : 'hover:bg-careca/10'}`;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_300px]">
      <section className="flex flex-col gap-4 min-w-0">
        <PostComposer onCreated={(p) => setPosts((list) => [p, ...(list || [])])} />

        <div className="flex gap-2">
          <button className={tabClass('todos')} onClick={() => setTab('todos')}>Todos</button>
          <button className={tabClass('seguindo')} onClick={() => setTab('seguindo')}>Seguindo</button>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {posts === null && !error && <Loading />}
        {posts?.length === 0 && (
          <EmptyState>
            {tab === 'seguindo' ? 'Siga alguns carecas para ver os posts deles aqui. 👀' : 'Nenhum post ainda. Seja o primeiro a brilhar!'}
          </EmptyState>
        )}
        {posts?.map((p) => (
          <PostCard key={p.id} post={p} onDeleted={(id) => setPosts((list) => list.filter((x) => x.id !== id))} />
        ))}
      </section>

      <div className="md:sticky md:top-24 h-fit">
        <Recommendations />
      </div>
    </div>
  );
}
