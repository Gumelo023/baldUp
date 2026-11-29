import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Pencil, CalendarDays, Sparkles, Grid3x3, Award } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PREFS, tempoDeCareca } from '../utils/format.js';
import Avatar from '../components/Avatar.jsx';
import LogoutButton from '../components/LogoutButton.jsx';
import FollowButton from '../components/FollowButton.jsx';
import PostCard from '../components/PostCard.jsx';
import ReportButton from '../components/ReportButton.jsx';
import Badges from '../components/Badges.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

// Medidor de brilho que enche com animação
function ShineMeter({ level }) {
  return (
    <div className="flex gap-1 mt-2" aria-label={`Brilho ${level} de 10`}>
      {Array.from({ length: 10 }, (_, i) => (
        <motion.span key={i} className={`h-2 flex-1 rounded-full ${i < level ? 'bg-ouro' : 'bg-careca/10'}`}
          initial={{ scaleY: 0.2, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }} />
      ))}
    </div>
  );
}

function Numero({ valor, label }) {
  return (
    <div className="text-center sm:text-left">
      <motion.b key={valor} initial={{ y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="block font-display text-2xl leading-none">
        {valor}
      </motion.b>
      <span className="text-sm text-careca/60">{label}</span>
    </div>
  );
}

export default function Profile() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState(null);
  const [aba, setAba] = useState('posts');
  const [error, setError] = useState('');
  const isMe = Number(id) === me.id;

  useEffect(() => {
    setUser(null);
    setPosts(null);
    setError('');
    setAba('posts');
    api(`/users/${id}`).then(setUser).catch((e) => setError(e.message));
    api(`/users/${id}/posts`).then(setPosts).catch(() => setPosts([]));
  }, [id]);

  if (error) return <p className="text-center text-red-600 py-10">{error}</p>;
  if (!user) return <Loading />;

  const pref = PREFS[user.shave_preference];
  const abas = [
    { id: 'posts', label: 'Posts', icon: Grid3x3 },
    { id: 'selos', label: 'Selos', icon: Award },
  ];

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5">
      <section className="card !p-0 overflow-hidden">
        {/* Capa dourada animada */}
        <div className="relative h-36 sm:h-48 capa-ouro">
          <motion.span className="absolute right-6 top-5 text-4xl" animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity }} aria-hidden="true">✨</motion.span>
          <span className="absolute left-1/3 bottom-4 text-2xl opacity-70 animate-flutuar" aria-hidden="true">✦</span>
        </div>

        <div className="px-5 sm:px-8 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16 sm:-mt-14">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }} className="self-center sm:self-auto">
              <Avatar user={user} size={124} ring gira className="drop-shadow-[0_10px_25px_rgba(245,183,0,0.45)]" />
            </motion.div>
            <div className="flex-1 min-w-0 text-center sm:text-left sm:pb-2">
              <h1 className="text-3xl font-extrabold break-words leading-tight">{user.name}</h1>
              <p className="text-sm text-careca/60">
                {pref ? `${pref.emoji} Time ${pref.label.toLowerCase()}` : 'Ainda escolhendo a lâmina'}
              </p>
            </div>
            <div className="flex gap-2 justify-center sm:pb-2">
              {isMe ? (
                <>
                  <Link to="/perfil/editar" className="btn-ghost"><Pencil size={16} /> Editar perfil</Link>
                  <LogoutButton variante="botao" />
                </>
              ) : (
                <>
                  <FollowButton key={user.id} userId={user.id} initial={user.is_following}
                    onChange={(f) => setUser((u) => ({ ...u, is_following: f, followers: u.followers + (f ? 1 : -1) }))} />
                  <Link to={`/chat/${user.id}`} className="btn-ghost"><MessageCircle size={16} /> Mensagem</Link>
                </>
              )}
            </div>
          </div>

          <p className="mt-4 text-careca/80 whitespace-pre-line break-words text-center sm:text-left">{user.bio || 'Sem bio, só brilho.'}</p>

          <div className="flex justify-around sm:justify-start sm:gap-10 mt-5">
            <Numero valor={posts?.length ?? '–'} label="posts" />
            <Numero valor={user.followers} label="seguidores" />
            <Numero valor={user.following} label="seguindo" />
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <div className="rounded-2xl bg-careca/[0.04] p-4">
              <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-careca/50 font-semibold"><CalendarDays size={14} /> Tempo de careca</dt>
              <dd className="font-semibold mt-1">{tempoDeCareca(user.bald_since)}</dd>
            </div>
            <div className="rounded-2xl bg-ouro-suave p-4 ring-1 ring-brilho/30">
              <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-careca/50 font-semibold"><Sparkles size={14} /> Nível de brilho</dt>
              <dd className="font-semibold mt-1">✨ {user.shine_level}/10</dd>
              <ShineMeter level={user.shine_level} />
            </div>
            <div className="rounded-2xl bg-careca/[0.04] p-4">
              <dt className="text-xs uppercase tracking-wide text-careca/50 font-semibold">Preferência</dt>
              <dd className="font-semibold mt-1">{pref ? `${pref.emoji} ${pref.label}` : 'Indeciso'}</dd>
            </div>
          </dl>
          {!isMe && <div className="mt-3 text-right"><ReportButton type="user" id={user.id} /></div>}
        </div>

        {/* Abas */}
        <div className="flex border-t border-careca/[0.07]">
          {abas.map(({ id: a, label, icon: Icon }) => (
            <button key={a} onClick={() => setAba(a)}
              className={`relative flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition ${aba === a ? 'text-careca' : 'text-careca/50 hover:text-careca'}`}>
              <Icon size={16} /> {label}
              {aba === a && <motion.span layoutId="aba-perfil" className="absolute top-0 inset-x-6 h-[3px] rounded-full bg-ouro" />}
            </button>
          ))}
        </div>
      </section>

      {aba === 'selos' ? (
        <Badges userId={user.id} isMe={isMe} />
      ) : (
        <section className="flex flex-col gap-4 max-w-[640px] w-full mx-auto">
          {posts === null && <Loading />}
          {posts?.length === 0 && (
            <div className="card">
              <EmptyState>{isMe ? 'Você ainda não postou nada. Seu primeiro post já vale um selo! 🐣' : 'Esse careca ainda não postou nada.'}</EmptyState>
            </div>
          )}
          {posts?.map((p) => (
            <PostCard key={p.id} post={p} onDeleted={(pid) => setPosts((l) => l.filter((x) => x.id !== pid))} />
          ))}
        </section>
      )}
    </div>
  );
}
