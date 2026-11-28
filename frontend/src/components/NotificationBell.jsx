import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { NotificationItem, EmptyNotifications } from './NotificationList.jsx';

const POLL_MS = 20000;
export const NOTIF_EVENT = 'baldup:notificacoes';

// Avisa o sininho que algo mudou (ex.: página de notificações marcou como lida)
export function refreshNotifications() {
  window.dispatchEvent(new Event(NOTIF_EVENT));
}

export default function NotificationBell() {
  const { user } = useAuth();
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const boxRef = useRef(null);

  const loadCount = useCallback(() => {
    api('/notifications/unread-count').then((d) => setUnread(d.unread)).catch(() => {});
  }, []);

  const loadList = useCallback(() => {
    setError('');
    api('/notifications?limit=10')
      .then(setItems)
      .catch((e) => setError(e.message));
  }, []);

  // Atualização periódica do contador (pausa com a aba escondida)
  useEffect(() => {
    loadCount();
    const timer = setInterval(() => { if (!document.hidden) loadCount(); }, POLL_MS);
    const onVisible = () => { if (!document.hidden) loadCount(); };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener(NOTIF_EVENT, loadCount);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener(NOTIF_EVENT, loadCount);
    };
  }, [loadCount]);

  // Se chegou coisa nova com o painel aberto, recarrega a lista
  useEffect(() => { if (open) loadList(); }, [open, unread, loadList]);

  // Fecha clicando fora ou com Esc
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function openItem(n) {
    setOpen(false);
    if (n.read) return;
    setItems((list) => list?.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
    setUnread((u) => Math.max(0, u - 1));
    api(`/notifications/${n.id}/read`, { method: 'PATCH' }).catch(() => {}).finally(refreshNotifications);
  }

  function readAll() {
    setItems((list) => list?.map((x) => ({ ...x, read: true })));
    setUnread(0);
    api('/notifications/read-all', { method: 'PATCH' }).catch(() => {}).finally(refreshNotifications);
  }

  const badge = unread > 99 ? '99+' : unread;

  return (
    <div className="relative" ref={boxRef}>
      <button
        onClick={() => setOpen(!open)}
        className={`relative w-10 h-10 grid place-items-center rounded-full text-xl transition hover:bg-creme/10 ${open ? 'bg-creme/10' : ''}`}
        aria-label={unread ? `Notificações: ${unread} não lidas` : 'Notificações'}
        aria-expanded={open}
      >
        <span className={unread ? 'inline-block animate-[sininho_1s_ease-in-out_2]' : ''}>🔔</span>
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-brilho text-careca text-xs font-bold grid place-items-center border-2 border-careca">
            {badge}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed left-2 right-2 top-16 md:absolute md:left-auto md:right-0 md:top-12 md:w-96 card !p-2 text-careca z-30">
          <div className="flex items-center justify-between px-2 pb-2 border-b-2 border-careca/10">
            <h2 className="font-display font-bold text-lg">Notificações ✨</h2>
            {unread > 0 && (
              <button onClick={readAll} className="text-xs font-semibold hover:text-brilho-escuro">
                Marcar todas como lidas
              </button>
            )}
          </div>
          <div className="max-h-[60vh] overflow-y-auto py-1">
            {error && <p className="text-sm text-red-600 p-3">{error}</p>}
            {!error && items === null && <p className="text-sm p-3 text-center">Polindo as notificações... ✨</p>}
            {items?.length === 0 && <EmptyNotifications />}
            {items?.length > 0 && (
              <ul className="flex flex-col gap-0.5">
                {items.map((n) => <NotificationItem key={n.id} n={n} myId={user.id} onOpen={openItem} />)}
              </ul>
            )}
          </div>
          <Link to="/notificacoes" onClick={() => setOpen(false)}
            className="block text-center text-sm font-semibold pt-2 border-t-2 border-careca/10 hover:text-brilho-escuro">
            Ver todas
          </Link>
        </div>
      )}
    </div>
  );
}
