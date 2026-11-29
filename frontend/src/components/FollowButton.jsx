import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, UserPlus } from 'lucide-react';
import { api } from '../services/api.js';
import { brilhar } from '../utils/efeitos.js';

export default function FollowButton({ userId, initial = false, onChange, small = false }) {
  const [following, setFollowing] = useState(initial);
  const [busy, setBusy] = useState(false);
  const btn = useRef(null);

  async function toggle() {
    setBusy(true);
    try {
      const r = await api(`/users/${userId}/follow`, { method: following ? 'DELETE' : 'POST' });
      if (r.following) brilhar(btn.current, { particulas: 18, espalhar: 50 });
      setFollowing(r.following);
      onChange?.(r.following);
    } finally {
      setBusy(false);
    }
  }

  const size = small ? '!px-3 !py-1.5 text-xs' : '';
  return (
    <motion.button ref={btn} onClick={toggle} disabled={busy} whileTap={{ scale: 0.9 }} layout
      className={`${following ? 'btn-ghost' : 'btn-brilho'} ${size}`}>
      {following ? <Check size={small ? 14 : 16} /> : <UserPlus size={small ? 14 : 16} />}
      {following ? 'Seguindo' : 'Seguir'}
    </motion.button>
  );
}
