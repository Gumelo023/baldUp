import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PREFS, tempoDeCareca } from '../utils/format.js';
import Avatar from '../components/Avatar.jsx';
import FollowButton from '../components/FollowButton.jsx';
import PostCard from '../components/PostCard.jsx';
import ReportButton from '../components/ReportButton.jsx';
import Badges from '../components/Badges.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

function ShineMeter({ level }) {
  return (
    <div className="flex gap-0.5 mt-1" aria-label={`Brilho ${level} de 10`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={`h-2.5 flex-1 rounded-full ${i < level ? 'bg-brilho' : 'bg-careca/10'}`} />
      ))}
    </div>
  );
}

export default function Profile() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState('');
  const isMe = Number(id) === me.id;

  useEffect(() => {
    setUser(null);
    setPosts(null);
    setError('');
    api(`/users/${id}`).then(setUser).catch((e) => setError(e.message));
    api(`/users/${id}/posts`).then(setPosts).catch(() => setPosts([]));
  }, [id]);

  if (error) return <p className="text-center text-red-600 py-10">{error}</p>;
  if (!user) return <Loading />;

  const pref = PREFS[user.shave_preference];

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <section className="card">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <Avatar user={user} size={112} className="!border-4" />
          <div className="text-center sm:text-left flex-1 min-w-0">
            <h1 className="text-3xl font-extrabold break-words">{user.name}</h1>
            <p className="text-careca/70 whitespace-pre-line break-words">{user.bio || 'Sem bio, só brilho.'}</p>
            <p className="text-sm mt-1">
              <b>{user.followers}</b> seguidores · <b>{user.following}</b> seguindo
            </p>
          </div>
          <div className="flex sm:flex-col gap-2">
            {isMe ? (
              <Link to="/perfil/editar" className="btn-ghost">Editar perfil</Link>
            ) : (
              <>
                <FollowButton key={user.id} userId={user.id} initial={user.is_following}
                  onChange={(f) => setUser((u) => ({ ...u, is_following: f, followers: u.followers + (f ? 1 : -1) }))} />
                <Link to={`/chat/${user.id}`} className="btn-ghost">Mensagem</Link>
              </>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl bg-creme p-3 border-2 border-careca">
            <dt className="text-xs uppercase text-careca/60">Tempo de careca</dt>
            <dd className="font-semibold">{tempoDeCareca(user.bald_since)}</dd>
          </div>
          <div className="rounded-xl bg-creme p-3 border-2 border-careca">
            <dt className="text-xs uppercase text-careca/60">Nível de brilho</dt>
            <dd className="font-semibold">✨ {user.shine_level}/10</dd>
            <ShineMeter level={user.shine_level} />
          </div>
          <div className="rounded-xl bg-creme p-3 border-2 border-careca">
            <dt className="text-xs uppercase text-careca/60">Preferência</dt>
            <dd className="font-semibold">{pref ? `${pref.emoji} ${pref.label}` : 'Indeciso'}</dd>
          </div>
        </dl>
        {!isMe && <div className="mt-3 text-right"><ReportButton type="user" id={user.id} /></div>}
      </section>

      <Badges userId={user.id} isMe={isMe} />

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Posts</h2>
        {posts === null && <Loading />}
        {posts?.length === 0 && (
          <EmptyState>{isMe ? 'Você ainda não postou nada. Seu primeiro post já vale um selo! 🐣' : 'Esse careca ainda não postou nada.'}</EmptyState>
        )}
        {posts?.map((p) => (
          <PostCard key={p.id} post={p} onDeleted={(pid) => setPosts((l) => l.filter((x) => x.id !== pid))} />
        ))}
      </section>
    </div>
  );
}
