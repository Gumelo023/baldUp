import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="text-xl font-bold">🏅 Selos e conquistas</h2>
        <span className="text-sm font-semibold rounded-full bg-brilho/15 px-3 py-1">{data.earned}/{data.badges.length} · ✨ {data.brilhos} brilhos</span>
      </div>
      {data.earned === 0 && (
        <p className="text-sm text-careca/60 mb-3">
          {isMe ? 'Nenhum selo ainda. Sua careca tá zerada de conquistas, bora brilhar!' : 'Ainda nenhum selo. Careca discreta.'}
        </p>
      )}
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {badges.map((b, i) => (
          <motion.li key={b.id} title={b.description}
            initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            whileHover={b.earned ? { y: -4, rotate: -1 } : { y: -2 }}
            className={`relative rounded-2xl p-3 flex flex-col items-center text-center gap-1 overflow-hidden ${
              b.earned ? 'bg-ouro-suave ring-1 ring-brilho/40 reflexo' : 'bg-careca/[0.03] border border-dashed border-careca/15'
            }`}>
            <motion.span className={`text-4xl ${b.earned ? 'drop-shadow-[0_4px_10px_rgba(245,183,0,0.5)]' : 'grayscale opacity-35'}`}
              whileHover={b.earned ? { scale: 1.2, rotate: [0, -10, 10, 0] } : {}} aria-hidden="true">{b.emoji}</motion.span>
            <span className={`font-bold text-sm leading-tight ${b.earned ? '' : 'text-careca/60'}`}>{b.name}</span>
            <span className="text-xs text-careca/55 leading-snug">{b.description}</span>
            {!b.earned && (
              <div className="w-full mt-1" aria-label={`Progresso ${b.progress} de ${b.target}`}>
                <div className="h-1.5 rounded-full bg-careca/10 overflow-hidden">
                  <motion.div className="h-full bg-ouro" initial={{ width: 0 }} animate={{ width: `${(b.progress / b.target) * 100}%` }}
                    transition={{ delay: 0.3, duration: 0.8 }} />
                </div>
                <span className="text-[10px] text-careca/50">{b.progress}/{b.target}</span>
              </div>
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
