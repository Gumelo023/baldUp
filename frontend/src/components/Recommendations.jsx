import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
      <h2 className="font-bold text-lg mb-3">Carecas para seguir</h2>
      {people === null && <p className="text-sm text-careca/60">Procurando reflexos...</p>}
      {people?.length === 0 && <p className="text-sm text-careca/60">Você já segue todo mundo. Que brilho social! ✨</p>}
      <ul className="flex flex-col gap-3">
        {people?.map((p) => (
          <li key={p.id} className="flex items-center gap-2">
            <Link to={`/perfil/${p.id}`}><Avatar user={p} size={36} /></Link>
            <div className="min-w-0 flex-1">
              <Link to={`/perfil/${p.id}`} className="font-semibold text-sm hover:underline block truncate">{p.name}</Link>
              <p className="text-xs text-careca/60 truncate">
                {p.same_preference
                  ? `Também é da ${PREFS[p.shave_preference].label.toLowerCase()} ${PREFS[p.shave_preference].emoji}`
                  : `Brilho ${p.shine_level}/10`}
              </p>
            </div>
            <FollowButton userId={p.id} small />
          </li>
        ))}
      </ul>
    </aside>
  );
}
