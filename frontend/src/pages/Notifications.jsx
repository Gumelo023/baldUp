import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { NotificationItem, EmptyNotifications } from '../components/NotificationList.jsx';
import { NOTIF_EVENT, refreshNotifications } from '../components/NotificationBell.jsx';

const PAGE = 30;

export default function Notifications() {
  const { user } = useAuth();
  const [items, setItems] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');

  function load() {
    api(`/notifications?limit=${PAGE}`)
      .then((list) => { setItems(list); setHasMore(list.length === PAGE); })
      .catch((e) => setError(e.message));
  }

  useEffect(() => {
    load();
    // Quando o sininho perceber novidade, a página também atualiza
    window.addEventListener(NOTIF_EVENT, load);
    return () => window.removeEventListener(NOTIF_EVENT, load);
  }, []);

  function loadMore() {
    const last = items[items.length - 1];
    api(`/notifications?limit=${PAGE}&before=${last.id}`)
      .then((list) => { setItems((cur) => [...cur, ...list]); setHasMore(list.length === PAGE); })
      .catch((e) => setError(e.message));
  }

  function openItem(n) {
    if (n.read) return;
    api(`/notifications/${n.id}/read`, { method: 'PATCH' }).catch(() => {}).finally(refreshNotifications);
  }

  function readAll() {
    setItems((list) => list.map((x) => ({ ...x, read: true })));
    api('/notifications/read-all', { method: 'PATCH' }).catch(() => {}).finally(refreshNotifications);
  }

  const unread = items?.filter((n) => !n.read).length || 0;

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Notificações 🔔</h1>
          <p className="text-careca/70">Quem andou reparando no seu brilho.</p>
        </div>
        {unread > 0 && <button onClick={readAll} className="btn-ghost !py-1.5 text-sm">Marcar todas como lidas</button>}
      </div>

      <section className="card !p-2">
        {error && <p className="text-red-600 p-3">{error}</p>}
        {!error && items === null && <p className="text-center py-6">Polindo as notificações... ✨</p>}
        {items?.length === 0 && <EmptyNotifications />}
        {items?.length > 0 && (
          <ul className="flex flex-col gap-0.5">
            {items.map((n) => <NotificationItem key={n.id} n={n} myId={user.id} onOpen={openItem} />)}
          </ul>
        )}
      </section>

      {hasMore && <button onClick={loadMore} className="btn-ghost self-center">Carregar mais</button>}
    </div>
  );
}
