import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api.js';

const PREFS = { gillete: '🪒 Gillete', maquininha: '⚡ Maquininha', navalha: '🔪 Navalha' };

function tempoDeCareca(date) {
  if (!date) return 'Não informado';
  const anos = Math.floor((Date.now() - new Date(date)) / (365.25 * 24 * 3600 * 1000));
  return anos < 1 ? 'Careca recém-polido' : `${anos} ano${anos > 1 ? 's' : ''} de brilho`;
}

export default function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/users/${id}`).then(setUser).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="text-center text-red-600">{error}</p>;
  if (!user) return <p className="text-center">Polindo o perfil... ✨</p>;

  return (
    <section className="card max-w-2xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="w-28 h-28 rounded-full bg-brilho border-4 border-careca overflow-hidden grid place-items-center text-4xl font-bold">
          {user.avatar_url ? <img src={user.avatar_url} alt="" className="w-full h-full object-cover" /> : user.name[0]}
        </div>
        <div className="text-center sm:text-left flex-1">
          <h1 className="text-3xl font-extrabold">{user.name}</h1>
          <p className="text-careca/70">{user.bio || 'Sem bio, só brilho.'}</p>
          <p className="text-sm mt-1">{user.followers} seguidores · {user.following} seguindo</p>
        </div>
        <button className="btn-brilho">Seguir</button>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
        <div className="rounded-xl bg-creme p-3 border-2 border-careca">
          <dt className="text-xs uppercase text-careca/60">Tempo de careca</dt>
          <dd className="font-semibold">{tempoDeCareca(user.bald_since)}</dd>
        </div>
        <div className="rounded-xl bg-creme p-3 border-2 border-careca">
          <dt className="text-xs uppercase text-careca/60">Nível de brilho</dt>
          <dd className="font-semibold">{'✨'.repeat(Math.ceil((user.shine_level || 0) / 2))} {user.shine_level}/10</dd>
        </div>
        <div className="rounded-xl bg-creme p-3 border-2 border-careca">
          <dt className="text-xs uppercase text-careca/60">Preferência</dt>
          <dd className="font-semibold">{PREFS[user.shave_preference] || 'Indeciso'}</dd>
        </div>
      </dl>
    </section>
  );
}
