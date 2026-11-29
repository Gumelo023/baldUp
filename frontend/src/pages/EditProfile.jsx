import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PREFS } from '../utils/format.js';
import Avatar from '../components/Avatar.jsx';
import ImageButton from '../components/ImageButton.jsx';

const SHINE_LABELS = ['', 'Fosco', 'Fosco', 'Opaco', 'Opaco', 'Acetinado', 'Acetinado', 'Polido', 'Polido', 'Espelhado', 'Cega a plateia'];

export default function EditProfile() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const novo = params.get('novo');
  const [form, setForm] = useState({
    name: user.name || '',
    bio: user.bio || '',
    avatar_url: user.avatar_url || '',
    bald_since: user.bald_since || '',
    shine_level: user.shine_level || 5,
    shave_preference: user.shave_preference || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const updated = await api('/users/me', {
        method: 'PUT',
        body: { ...form, shine_level: Number(form.shine_level) },
      });
      setUser(updated);
      navigate(`/perfil/${user.id}`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <section className="card max-w-xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-1">{novo ? 'Bem-vindo ao baldUp! 🎉' : 'Editar perfil'}</h1>
      <p className="text-careca/70 mb-6">{novo ? 'Conta um pouco sobre essa cúpula brilhante.' : 'Dê aquele polimento no seu perfil.'}</p>

      <form onSubmit={save} className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <Avatar user={{ name: form.name, avatar_url: form.avatar_url }} size={80} />
          <div className="flex flex-col gap-2">
            <ImageButton onUploaded={(url) => setForm((f) => ({ ...f, avatar_url: url }))} onError={setError}>
              📷 Trocar foto
            </ImageButton>
            {form.avatar_url && (
              <button type="button" className="text-xs text-careca/60 hover:text-red-600"
                onClick={() => setForm({ ...form, avatar_url: '' })}>Remover foto</button>
            )}
          </div>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-semibold">Nome</span>
          <input className="input" required maxLength={100} value={form.name} onChange={set('name')} />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-semibold">Bio</span>
          <textarea className="input min-h-20" maxLength={300} placeholder="Careca desde o útero, fã de protetor FPS 70..."
            value={form.bio} onChange={set('bio')} />
          <span className="text-xs text-careca/50 text-right">{form.bio.length}/300</span>
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-semibold">Careca desde</span>
          <input className="input" type="date" max={new Date().toISOString().slice(0, 10)}
            value={form.bald_since} onChange={set('bald_since')} />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-semibold">Nível de brilho: {form.shine_level}/10 · <i>{SHINE_LABELS[form.shine_level]}</i></span>
          <input type="range" min={1} max={10} value={form.shine_level} onChange={set('shine_level')} className="accent-brilho" />
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="font-semibold mb-1">Preferência de raspagem</legend>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(PREFS).map(([key, p]) => (
              <label key={key}
                className={`cursor-pointer rounded-2xl p-3 text-center transition hover:-translate-y-0.5 active:scale-95
                  ${form.shave_preference === key ? 'bg-ouro text-noite shadow-botao' : 'bg-careca/[0.04] ring-1 ring-careca/10 hover:bg-careca/[0.08]'}`}>
                <input type="radio" name="pref" value={key} className="sr-only"
                  checked={form.shave_preference === key} onChange={set('shave_preference')} />
                <div className="text-2xl">{p.emoji}</div>
                <div className="text-sm font-semibold">{p.label}</div>
              </label>
            ))}
          </div>
        </fieldset>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div className="flex gap-3 justify-end">
          <button type="button" className="btn-ghost" onClick={() => navigate(novo ? '/feed' : `/perfil/${user.id}`)}>
            {novo ? 'Depois' : 'Cancelar'}
          </button>
          <button className="btn-brilho" disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</button>
        </div>
      </form>
    </section>
  );
}
