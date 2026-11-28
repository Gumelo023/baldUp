import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import Loading from './Loading.jsx';

// Selos e conquistas do perfil: os conquistados brilham, os outros mostram o progresso
export default function Badges({ userId, isMe }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setData(null);
    setError('');
    api(`/users/${userId}/badges`).then(setData).catch((e) => setError(e.message));
  }, [userId]);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <Loading small />;

  // Conquistados primeiro, depois os mais perto de conquistar
  const badges = [...data.badges].sort(
    (a, b) => b.earned - a.earned || b.progress / b.target - a.progress / a.target
  );

  return (
    <section className="card">
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h2 className="text-xl font-bold">🏅 Selos e conquistas</h2>
        <span className="text-sm font-semibold">{data.earned}/{data.badges.length} · ✨ {data.brilhos} brilhos</span>
      </div>
      {data.earned === 0 && (
        <p className="text-sm text-careca/60 mb-3">
          {isMe ? 'Nenhum selo ainda. Sua careca tá zerada de conquistas, bora brilhar!' : 'Ainda nenhum selo. Careca discreta.'}
        </p>
      )}
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {badges.map((b) => (
          <li key={b.id} title={b.description}
            className={`rounded-xl border-2 p-3 flex flex-col items-center text-center gap-1 ${
              b.earned ? 'border-careca bg-brilho/25 shadow-[2px_2px_0_#111111]' : 'border-dashed border-careca/30 bg-creme'
            }`}>
            <span className={`text-3xl ${b.earned ? '' : 'grayscale opacity-40'}`} aria-hidden="true">{b.emoji}</span>
            <span className={`font-bold text-sm leading-tight ${b.earned ? '' : 'text-careca/60'}`}>{b.name}</span>
            <span className="text-xs text-careca/60 leading-snug">{b.description}</span>
            {!b.earned && (
              <div className="w-full mt-1" aria-label={`Progresso ${b.progress} de ${b.target}`}>
                <div className="h-1.5 rounded-full bg-careca/10 overflow-hidden">
                  <div className="h-full bg-brilho" style={{ width: `${(b.progress / b.target) * 100}%` }} />
                </div>
                <span className="text-[10px] text-careca/50">{b.progress}/{b.target}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
