import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../services/api.js';
import { PREFS } from '../utils/format.js';
import Avatar from './Avatar.jsx';
import FollowButton from './FollowButton.jsx';

export default function Recommendations() {
  const [people, setPeople] = useState(null);

  useEffect(() => {
    api('/users/recommendations').then(setPeople).catch(() => setPeople([]));
  }, []);

  return (
    <aside className="card h-fit">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="font-bold text-lg">Carecas para seguir</h2>
        <span className="text-xs text-careca/50">mesma vibe ✨</span>
      </div>
      {people === null && <p className="text-sm text-careca/60">Procurando reflexos...</p>}
      {people?.length === 0 && <p className="text-sm text-careca/60">Você já segue todo mundo. Que brilho social! ✨</p>}
      <ul className="flex flex-col gap-1">
        {people?.slice(0, 5).map((p, i) => (
          <motion.li key={p.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            className="flex items-center gap-2.5 rounded-2xl p-1.5 -mx-1.5 hover:bg-careca/[0.04] transition">
            <Link to={`/perfil/${p.id}`}><Avatar user={p} size={40} /></Link>
            <div className="min-w-0 flex-1">
              <Link to={`/perfil/${p.id}`} className="font-semibold text-sm hover:underline block truncate">{p.name}</Link>
              <p className="text-xs text-careca/55 truncate">
                {p.same_preference
                  ? `Também é da ${PREFS[p.shave_preference].label.toLowerCase()} ${PREFS[p.shave_preference].emoji}`
                  : `Brilho ${p.shine_level}/10`}
              </p>
            </div>
            <FollowButton userId={p.id} small />
          </motion.li>
        ))}
      </ul>
    </aside>
  );
}
