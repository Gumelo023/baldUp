import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api.js';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ImageButton from '../components/ImageButton.jsx';

function GroupCover({ group, className = 'h-24' }) {
  return group.cover_url
    ? <img src={group.cover_url} alt="" className={`w-full object-cover ${className}`} />
    : <div className={`tinta-fixa w-full bg-careca grid place-items-center text-4xl ${className}`}>🥚</div>;
}
export { GroupCover };

function NewGroupForm({ onCancel }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', description: '', cover_url: '' });
  const [error, setError] = useState('');

  async function create(e) {
    e.preventDefault();
    try {
      const { id } = await api('/groups', { method: 'POST', body: form });
      navigate(`/grupos/${id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={create} className="card flex flex-col gap-3">
      <h2 className="font-bold text-lg">Nova comunidade</h2>
      <input className="input" placeholder="Nome (ex.: Clube da Navalha)" required maxLength={100}
        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <textarea className="input" placeholder="Sobre o que é o grupo?" maxLength={500}
        value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      {form.cover_url && <img src={form.cover_url} alt="" className="rounded-xl h-32 object-cover border-2 border-careca" />}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <div className="flex justify-between">
        <ImageButton onUploaded={(url) => setForm((f) => ({ ...f, cover_url: url }))} onError={setError}>🖼️ Capa</ImageButton>
        <div className="flex gap-2">
          <button type="button" className="btn-ghost" onClick={onCancel}>Cancelar</button>
          <button className="btn-brilho">Criar</button>
        </div>
      </div>
    </form>
  );
}

export default function Groups() {
  const [groups, setGroups] = useState(null);
  const [q, setQ] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      api(`/groups?q=${encodeURIComponent(q)}`).then(setGroups).catch(() => setGroups([]));
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <h1 className="text-3xl font-extrabold">Grupos e comunidades</h1>
        {!creating && <button className="btn-brilho" onClick={() => setCreating(true)}>+ Criar grupo</button>}
      </div>
      {creating && <NewGroupForm onCancel={() => setCreating(false)} />}

      <input className="input" placeholder="🔍 Buscar grupos..." value={q} onChange={(e) => setQ(e.target.value)} />

      {groups === null && <Loading />}
      {groups?.length === 0 && <EmptyState>Nenhum grupo encontrado. Que tal criar o primeiro?</EmptyState>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups?.map((g) => (
          <Link key={g.id} to={`/grupos/${g.id}`} className="card !p-0 overflow-hidden hover:-translate-y-0.5 transition">
            <GroupCover group={g} />
            <div className="p-4">
              <h3 className="font-bold text-lg truncate">{g.name}</h3>
              <p className="text-sm text-careca/70 line-clamp-2 min-h-10">{g.description || 'Sem descrição.'}</p>
              <p className="text-xs mt-2 font-semibold">
                👥 {g.members} {g.members === 1 ? 'membro' : 'membros'}
                {g.is_member && <span className="ml-2 bg-brilho px-2 py-0.5 rounded-full">Participando</span>}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
