import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api.js';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from '../components/Avatar.jsx';
import PostCard from '../components/PostCard.jsx';
import PostComposer from '../components/PostComposer.jsx';
import ReportButton from '../components/ReportButton.jsx';
import { GroupCover } from './Groups.jsx';

export default function GroupPage() {
  const { id } = useParams();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [posts, setPosts] = useState(null);
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');

  const loadMembers = () => api(`/groups/${id}/members`).then(setMembers);

  useEffect(() => {
    api(`/groups/${id}`).then(setGroup).catch((e) => setError(e.message));
    api(`/groups/${id}/posts`).then(setPosts).catch(() => setPosts([]));
    loadMembers();
  }, [id]);

  async function toggleMembership() {
    try {
      const r = await api(`/groups/${id}/join`, { method: group.is_member ? 'DELETE' : 'POST' });
      setGroup((g) => ({ ...g, is_member: r.is_member, members: g.members + (r.is_member ? 1 : -1) }));
      loadMembers();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeGroup() {
    if (!window.confirm('Apagar o grupo e todos os posts dele?')) return;
    await api(`/groups/${id}`, { method: 'DELETE' });
    navigate('/grupos');
  }

  if (error && !group) return <p className="text-center text-red-600 py-10">{error}</p>;
  if (!group) return <Loading />;
  const isOwner = group.owner_id === user.id;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_260px]">
      <div className="flex flex-col gap-4 min-w-0">
        <section className="card !p-0 overflow-hidden">
          <GroupCover group={group} className="h-36 md:h-48" />
          <div className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-extrabold break-words">{group.name}</h1>
              <p className="text-careca/70 whitespace-pre-line">{group.description || 'Sem descrição.'}</p>
              <p className="text-sm mt-1 font-semibold">👥 {group.members} {group.members === 1 ? 'membro' : 'membros'}</p>
            </div>
            <div className="flex gap-2 items-center">
              {!isOwner && (
                <button onClick={toggleMembership} className={group.is_member ? 'btn-ghost' : 'btn-brilho'}>
                  {group.is_member ? 'Sair do grupo' : 'Entrar no grupo'}
                </button>
              )}
              {(isOwner || isAdmin) && <button onClick={removeGroup} className="text-sm text-careca/60 hover:text-red-600">Apagar grupo</button>}
              {!isOwner && <ReportButton type="group" id={group.id} />}
            </div>
          </div>
          {error && <p className="text-red-600 text-sm px-4 pb-3">{error}</p>}
        </section>

        {group.is_member ? (
          <PostComposer groupId={group.id} onCreated={(p) => setPosts((l) => [p, ...(l || [])])} />
        ) : (
          <p className="card text-center text-careca/70">Entre no grupo para postar aqui. 🔒</p>
        )}

        {posts === null && <Loading />}
        {posts?.length === 0 && <EmptyState>Nenhum post no grupo ainda. Quebra o gelo (e reflete a luz)!</EmptyState>}
        {posts?.map((p) => (
          <PostCard key={p.id} post={p} onDeleted={(pid) => setPosts((l) => l.filter((x) => x.id !== pid))} />
        ))}
      </div>

      <aside className="card h-fit">
        <h2 className="font-bold mb-3">Membros</h2>
        <ul className="flex flex-col gap-2">
          {members.map((m) => (
            <li key={m.id}>
              <Link to={`/perfil/${m.id}`} className="flex items-center gap-2 hover:underline">
                <Avatar user={m} size={30} />
                <span className="text-sm truncate flex-1">{m.name}</span>
                {m.role === 'owner' && <span className="text-xs bg-brilho px-2 rounded-full">dono</span>}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
