import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, Users } from 'lucide-react';
import { api } from '../services/api.js';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ImageButton from '../components/ImageButton.jsx';

function GroupCover({ group, className = 'h-24' }) {
  return group.cover_url
    ? <img src={group.cover_url} alt="" className={`w-full object-cover ${className}`} />
    : <div className={`w-full capa-ouro grid place-items-center text-5xl ${className}`}><span className="drop-shadow-lg">🥚</span></div>;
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
    <motion.form onSubmit={create} className="card flex flex-col gap-3 overflow-hidden"
      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
      <h2 className="font-bold text-lg">Nova comunidade</h2>
      <input className="input" placeholder="Nome (ex.: Clube da Navalha)" required maxLength={100}
        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <textarea className="input" placeholder="Sobre o que é o grupo?" maxLength={500}
        value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      {form.cover_url && <img src={form.cover_url} alt="" className="rounded-2xl h-32 object-cover" />}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <div className="flex justify-between">
        <ImageButton onUploaded={(url) => setForm((f) => ({ ...f, cover_url: url }))} onError={setError}>🖼️ Capa</ImageButton>
        <div className="flex gap-2">
          <button type="button" className="btn-ghost" onClick={onCancel}>Cancelar</button>
          <button className="btn-brilho">Criar</button>
        </div>
      </div>
    </motion.form>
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
      <div className="rounded-3xl tinta-fixa bg-noite text-luz p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-brilho/30 blur-3xl" aria-hidden="true" />
        <motion.span className="absolute right-6 bottom-2 text-7xl sm:text-8xl opacity-90" aria-hidden="true"
          animate={{ rotate: [0, 8, -6, 0] }} transition={{ duration: 4, repeat: Infinity }}>👥</motion.span>
        <p className="text-brilho font-bold text-xs uppercase tracking-widest mb-1">Comunidades</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold max-w-md leading-tight">Ache sua tribo de carecas</h1>
        <p className="text-luz/70 mt-1 max-w-md text-sm">Clube da navalha, amantes de protetor solar, filósofos do vento na nuca... tem lugar pra todo mundo.</p>
        {!creating && <button className="btn-brilho mt-4" onClick={() => setCreating(true)}><Plus size={18} /> Criar grupo</button>}
      </div>
      <AnimatePresence>{creating && <NewGroupForm onCancel={() => setCreating(false)} />}</AnimatePresence>

      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-careca/40" />
        <input className="input !rounded-full !pl-11" placeholder="Buscar grupos..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {groups === null && <Loading />}
      {groups?.length === 0 && <EmptyState>Nenhum grupo encontrado. Que tal criar o primeiro?</EmptyState>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups?.map((g, i) => (
          <motion.div key={g.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 9) * 0.05 }}
            whileHover={{ y: -6 }}>
            <Link to={`/grupos/${g.id}`} className="card !p-0 overflow-hidden block h-full group hover:shadow-flutua transition-shadow">
              <div className="overflow-hidden">
                <div className="transition duration-500 group-hover:scale-105"><GroupCover group={g} className="h-32" /></div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg truncate">{g.name}</h3>
                <p className="text-sm text-careca/65 line-clamp-2 min-h-10">{g.description || 'Sem descrição.'}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs font-semibold text-careca/60 flex items-center gap-1.5">
                    <Users size={14} /> {g.members} {g.members === 1 ? 'membro' : 'membros'}
                  </span>
                  {g.is_member
                    ? <span className="text-xs font-bold bg-brilho/20 text-brilho-escuro dark:text-brilho px-2.5 py-1 rounded-full">✓ Participando</span>
                    : <span className="text-xs font-bold bg-careca text-creme px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">Ver grupo</span>}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
