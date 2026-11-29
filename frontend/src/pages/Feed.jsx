import { Fragment, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { api } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';
import PostComposer from '../components/PostComposer.jsx';
import Stories from '../components/Stories.jsx';
import FeedSidebar from '../components/FeedSidebar.jsx';
import Recommendations from '../components/Recommendations.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Anuncio from '../components/Anuncio.jsx';
import { ANUNCIOS, embaralhar } from '../utils/anuncios.js';
import { NOVO_POST } from '../context/ComposeContext.jsx';

// Um anúncio de mentirinha a cada tantos posts
const POSTS_POR_ANUNCIO = 4;

const ABAS = [
  { id: 'todos', label: 'Para você' },
  { id: 'seguindo', label: 'Seguindo' },
];

// Esqueleto de post enquanto carrega
function PostFantasma() {
  return (
    <div className="card animate-pulse" aria-hidden="true">
      <div className="flex gap-3 items-center mb-4">
        <div className="w-11 h-11 rounded-full bg-careca/[0.08]" />
        <div className="flex-1"><div className="h-3 w-32 rounded bg-careca/[0.08] mb-2" /><div className="h-2 w-16 rounded bg-careca/[0.06]" /></div>
      </div>
      <div className="h-3 rounded bg-careca/[0.07] mb-2" />
      <div className="h-3 w-2/3 rounded bg-careca/[0.07] mb-4" />
      <div className="h-48 rounded-2xl bg-careca/[0.05]" />
    </div>
  );
}

export default function Feed() {
  const [posts, setPosts] = useState(null);
  const [destaques, setDestaques] = useState(null);
  const [tab, setTab] = useState('todos');
  const [error, setError] = useState('');
  const [anuncios] = useState(() => embaralhar(ANUNCIOS));

  useEffect(() => {
    setPosts(null);
    setError('');
    api(tab === 'seguindo' ? '/posts?following=1' : '/posts')
      .then((list) => { setPosts(list); if (tab === 'todos') setDestaques(list); })
      .catch((e) => setError(e.message));
  }, [tab]);

  // Post criado pelo botão "+" de qualquer tela
  useEffect(() => {
    const novo = (e) => setPosts((list) => (list ? [e.detail, ...list] : list));
    window.addEventListener(NOVO_POST, novo);
    return () => window.removeEventListener(NOVO_POST, novo);
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] max-w-[1040px] mx-auto">
      <section className="flex flex-col gap-4 min-w-0 max-w-[640px] w-full mx-auto">
        <Stories posts={destaques} />
        <PostComposer compacto onCreated={(p) => setPosts((list) => [p, ...(list || [])])} />

        <div className="flex gap-1 p-1 rounded-full bg-careca/[0.05] w-fit">
          {ABAS.map((a) => (
            <button key={a.id} onClick={() => setTab(a.id)}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold transition ${tab === a.id ? 'text-creme' : 'text-careca/60 hover:text-careca'}`}>
              {tab === a.id && (
                <motion.span layoutId="aba-feed" className="absolute inset-0 rounded-full bg-careca"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
              )}
              <span className="relative">{a.label}</span>
            </button>
          ))}
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {posts === null && !error && (
          <>
            <Loading className="!py-2" />
            <PostFantasma />
            <PostFantasma />
          </>
        )}
        {posts?.length === 0 && (
          <div className="card">
            <EmptyState>
              {tab === 'seguindo' ? 'Siga alguns carecas para ver os posts deles aqui. 👀' : 'Nenhum post ainda. Seja o primeiro a brilhar!'}
            </EmptyState>
          </div>
        )}
        {posts?.map((p, i) => {
          const temAnuncio = (i + 1) % POSTS_POR_ANUNCIO === 0;
          // O primeiro anúncio da lista fica na coluna da direita; o feed usa os outros
          const anuncio = anuncios[1 + (((i + 1) / POSTS_POR_ANUNCIO - 1) % (anuncios.length - 1))];
          return (
            <Fragment key={p.id}>
              <PostCard post={p} onDeleted={(id) => setPosts((list) => list.filter((x) => x.id !== id))} />
              {temAnuncio && <Anuncio key={`anuncio-${i}`} anuncio={anuncio} />}
            </Fragment>
          );
        })}
        {/* Feed curtinho: mostra um anúncio no fim pra ninguém ficar sem propaganda */}
        {posts?.length > 0 && posts.length < POSTS_POR_ANUNCIO && <Anuncio anuncio={anuncios[1]} />}

        {/* No celular as recomendações aparecem no fim do feed */}
        <div className="lg:hidden"><Recommendations /></div>
      </section>

      <div className="hidden lg:block">
        <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto sem-barra pb-4"><FeedSidebar anuncio={anuncios[0]} /></div>
      </div>
    </div>
  );
}
