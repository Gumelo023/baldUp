import { useState } from 'react';
import { api } from '../services/api.js';

export default function FollowButton({ userId, initial = false, onChange, small = false }) {
  const [following, setFollowing] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    try {
      const r = await api(`/users/${userId}/follow`, { method: following ? 'DELETE' : 'POST' });
      setFollowing(r.following);
      onChange?.(r.following);
    } finally {
      setBusy(false);
    }
  }

  const size = small ? '!px-3 !py-1 text-sm' : '';
  return (
    <button onClick={toggle} disabled={busy} className={`${following ? 'btn-ghost' : 'btn-brilho'} ${size}`}>
      {following ? 'Seguindo' : 'Seguir'}
    </button>
  );
}
