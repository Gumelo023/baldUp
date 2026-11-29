import { Link } from 'react-router-dom';
import Avatar from './Avatar.jsx';
import { REACTIONS, timeAgo } from '../utils/format.js';

const TYPE_EMOJI = { like: '💛', comment: '💬', follow: '👀', message: '✉️' };

// Texto engraçado de cada tipo de notificação
function describe(n) {
  switch (n.type) {
    case 'like':
      return 'deu uma curtida brilhante no seu post';
    case 'reaction': {
      const r = REACTIONS.find((x) => x.type === n.reaction_type);
      return r ? `reagiu com ${r.emoji} ${r.label} ao seu post` : 'reagiu ao seu post';
    }
    case 'comment':
      return 'comentou no seu post';
    case 'follow':
      return 'começou a seguir sua careca';
    case 'message':
      return 'mandou uma mensagem';
    default:
      return 'fez algo brilhante';
  }
}

// Para onde a notificação leva quando clicada
export function notificationLink(n, myId) {
  if (n.type === 'message') return `/chat/${n.actor_id}`;
  if (n.type === 'follow') return `/perfil/${n.actor_id}`;
  if (n.group_id) return `/grupos/${n.group_id}`;
  return `/perfil/${myId}`;
}

export function NotificationItem({ n, myId, onOpen }) {
  const emoji = n.type === 'reaction'
    ? REACTIONS.find((x) => x.type === n.reaction_type)?.emoji || '✨'
    : TYPE_EMOJI[n.type];
  const quote = n.preview || (n.post_excerpt && n.type !== 'message' ? n.post_excerpt : null);

  return (
    <li>
      <Link
        to={notificationLink(n, myId)}
        onClick={() => onOpen?.(n)}
        className={`flex gap-3 items-start px-3 py-2.5 rounded-2xl transition hover:bg-careca/[0.05] ${n.read ? '' : 'bg-brilho/10'}`}
      >
        <div className="relative">
          <Avatar user={{ name: n.actor_name, avatar_url: n.actor_avatar }} size={40} />
          <span className="absolute -bottom-1 -right-1 text-sm leading-none bg-superficie rounded-full p-0.5 shadow-duro-sm">
            {emoji}
          </span>
        </div>
        <div className="flex-1 min-w-0 text-sm text-careca">
          <p className="break-words">
            <b>{n.actor_name}</b> {describe(n)}
          </p>
          {quote && <p className="text-careca/60 truncate">“{quote}”</p>}
          <p className="text-xs text-careca/50 mt-0.5">{timeAgo(n.created_at)}</p>
        </div>
        {!n.read && <span className="mt-2 w-2.5 h-2.5 rounded-full bg-brilho ring-4 ring-brilho/20 shrink-0" aria-label="Não lida" />}
      </Link>
    </li>
  );
}

export function EmptyNotifications() {
  return (
    <div className="text-center py-8 px-4 text-careca/70">
      <p className="text-3xl mb-1">🦗</p>
      <p className="font-semibold">Nenhuma notificação.</p>
      <p className="text-sm">Silêncio total, igual vento batendo na careca.</p>
    </div>
  );
}
