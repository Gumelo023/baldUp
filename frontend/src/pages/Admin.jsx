import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { timeAgo } from '../utils/format.js';

const STAT_LABELS = {
  users: 'Usuários', banned: 'Banidos', posts: 'Posts', comments: 'Comentários',
  groups: 'Grupos', messages: 'Mensagens', pending_reports: 'Denúncias pendentes',
};
const TYPE_LABELS = { post: 'Post', comment: 'Comentário', user: 'Usuário', group: 'Grupo' };

function Stats() {
  const [s, setS] = useState(null);
  useEffect(() => { api('/admin/stats').then(setS); }, []);
  if (!s) return null;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {Object.entries(STAT_LABELS).map(([k, label]) => (
        <div key={k} className={`card !p-3 ${k === 'pending_reports' && s[k] ? 'bg-brilho' : ''}`}>
          <p className="text-2xl font-extrabold">{s[k]}</p>
          <p className="text-xs text-careca/70">{label}</p>
        </div>
      ))}
    </div>
  );
}

function Reports() {
  const [status, setStatus] = useState('pendente');
  const [reports, setReports] = useState(null);
  const load = () => api(`/admin/reports?status=${status}`).then(setReports);
  useEffect(() => { setReports(null); load(); }, [status]);

  async function resolve(r, newStatus, removeContent = false) {
    if (removeContent) {
      if (r.target_type === 'user') {
        await api(`/admin/users/${r.target_id}/ban`, { method: 'PATCH', body: { banned: true } });
      } else {
        await api(`/admin/content/${r.target_type}/${r.target_id}`, { method: 'DELETE' });
      }
    }
    await api(`/admin/reports/${r.id}`, { method: 'PATCH', body: { status: newStatus } });
    load();
  }

  const link = (r) => (r.target_type === 'user' ? `/perfil/${r.target_id}` : r.target_type === 'group' ? `/grupos/${r.target_id}` : null);

  return (
    <section className="card">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h2 className="text-xl font-bold flex-1">Denúncias</h2>
        <select className="input !w-auto !py-1.5" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pendente">Pendentes</option>
          <option value="resolvido">Resolvidas</option>
          <option value="descartado">Descartadas</option>
        </select>
      </div>
      {reports?.length === 0 && <p className="text-careca/60">Nada por aqui. Moderação brilhando! ✨</p>}
      <ul className="flex flex-col gap-3">
        {reports?.map((r) => (
          <li key={r.id} className="rounded-2xl bg-careca/[0.03] ring-1 ring-careca/10 p-4 flex flex-col gap-2">
            <div className="flex flex-wrap gap-2 items-baseline text-sm">
              <span className="bg-careca text-creme px-2 rounded-full text-xs">{TYPE_LABELS[r.target_type]} #{r.target_id}</span>
              <span>denunciado por <Link to={`/perfil/${r.reporter_id}`} className="font-semibold underline">{r.reporter_name}</Link></span>
              <span className="text-careca/50 text-xs">{timeAgo(r.created_at)}</span>
            </div>
            <p><b>Motivo:</b> {r.reason}</p>
            <p className="text-sm bg-creme rounded-lg p-2 italic break-words">
              {r.target_preview ?? '(conteúdo já removido)'}
              {link(r) && <> · <Link to={link(r)} className="underline not-italic">ver</Link></>}
            </p>
            {status === 'pendente' && (
              <div className="flex flex-wrap gap-2">
                {r.target_preview != null && (
                  <button onClick={() => resolve(r, 'resolvido', true)} className="btn !py-1 !px-3 text-sm bg-red-600 text-white">
                    {r.target_type === 'user' ? 'Banir usuário' : 'Apagar conteúdo'}
                  </button>
                )}
                <button onClick={() => resolve(r, 'resolvido')} className="btn-brilho !py-1 !px-3 text-sm">Marcar resolvida</button>
                <button onClick={() => resolve(r, 'descartado')} className="btn-ghost !py-1 !px-3 text-sm">Descartar</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Users() {
  const { user: me } = useAuth();
  const [q, setQ] = useState('');
  const [users, setUsers] = useState([]);
  const load = () => api(`/admin/users?q=${encodeURIComponent(q)}`).then(setUsers);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [q]);

  async function ban(u) {
    await api(`/admin/users/${u.id}/ban`, { method: 'PATCH', body: { banned: !u.is_banned } });
    load();
  }
  async function role(u) {
    await api(`/admin/users/${u.id}/role`, { method: 'PATCH', body: { role: u.role === 'admin' ? 'user' : 'admin' } });
    load();
  }

  return (
    <section className="card">
      <h2 className="text-xl font-bold mb-3">Usuários</h2>
      <input className="input mb-3" placeholder="🔍 Buscar por nome ou e-mail" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b-2 border-careca">
              <th className="py-2 pr-2">Nome</th><th className="pr-2">E-mail</th><th className="pr-2">Posts</th><th className="pr-2">Papel</th><th />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className={`border-b border-careca/10 ${u.is_banned ? 'opacity-50' : ''}`}>
                <td className="py-2 pr-2"><Link to={`/perfil/${u.id}`} className="font-semibold hover:underline">{u.name}</Link></td>
                <td className="pr-2 break-all">{u.email}</td>
                <td className="pr-2">{u.posts}</td>
                <td className="pr-2">{u.role === 'admin' ? '👑 admin' : 'usuário'}{u.is_banned && ' · 🚫 banido'}</td>
                <td className="text-right whitespace-nowrap">
                  {u.id !== me.id && (
                    <>
                      <button onClick={() => role(u)} className="text-xs underline mr-3">{u.role === 'admin' ? 'Tirar admin' : 'Tornar admin'}</button>
                      <button onClick={() => ban(u)} className={`text-xs underline ${u.is_banned ? '' : 'text-red-600'}`}>
                        {u.is_banned ? 'Desbanir' : 'Banir'}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Admin() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-extrabold">👑 Painel admin</h1>
      <Stats />
      <Reports />
      <Users />
    </div>
  );
}
