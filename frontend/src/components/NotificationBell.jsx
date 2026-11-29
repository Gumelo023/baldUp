import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useUnread, setUnread, refreshNotifications, NOTIF_EVENT } from '../hooks/useUnread.js';
import { NotificationItem, EmptyNotifications } from './NotificationList.jsx';

export { refreshNotifications, NOTIF_EVENT };

// Sininho de notificações.
// variante "icone": botão redondo (barra do celular). "sidebar": item do menu lateral, painel abre ao lado.
export default function NotificationBell({ variante = 'icone', compacto = false }) {
  const { user } = useAuth();
  const unread = useUnread();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const boxRef = useRef(null);

  const loadList = useCallback(() => {
    setError('');
    api('/notifications?limit=10').then(setItems).catch((e) => setError(e.message));
  }, []);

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
  const sidebar = variante === 'sidebar';

  const contador = unread > 0 && (
    <motion.span
      key={badge}
      initial={{ scale: 0.4 }}
      animate={{ scale: 1 }}
      className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold grid place-items-center ring-2 ring-superficie"
    >
      {badge}
    </motion.span>
  );

  return (
    <div className="relative" ref={boxRef}>
      <button
        onClick={() => setOpen(!open)}
        className={sidebar
          ? `group w-full flex items-center gap-4 rounded-2xl p-3 transition hover:bg-careca/[0.06] ${open ? 'bg-careca/[0.06] font-bold' : 'font-medium'} ${compacto ? 'justify-center' : ''}`
          : `relative w-10 h-10 grid place-items-center rounded-full transition hover:bg-careca/[0.08] ${open ? 'bg-careca/[0.08]' : ''}`}
        aria-label={unread ? `Notificações: ${unread} não lidas` : 'Notificações'}
        aria-expanded={open}
      >
        <span className={`relative inline-grid place-items-center ${sidebar ? 'transition group-hover:scale-110' : ''}`}>
          <Bell size={sidebar ? 26 : 22} strokeWidth={open ? 2.5 : 2}
            className={unread ? 'animate-[sininho_1s_ease-in-out_2] origin-top' : ''} />
          {contador}
        </span>
        {sidebar && !compacto && <span className="text-[15px]">Notificações</span>}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: sidebar ? 0 : -8, x: sidebar ? -8 : 0, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className={`card !p-2 !shadow-flutua text-careca z-50 ${sidebar
              ? 'fixed top-4 bottom-4 w-[380px] flex flex-col ' + (compacto ? 'left-24' : 'left-[17rem]')
              : 'fixed left-2 right-2 top-16 md:absolute md:left-auto md:right-0 md:top-12 md:w-96'}`}
          >
            <div className="flex items-center justify-between px-3 py-2">
              <h2 className="font-display font-bold text-xl">Notificações ✨</h2>
              {unread > 0 && (
                <button onClick={readAll} className="text-xs font-semibold text-brilho-escuro hover:underline">
                  Marcar todas como lidas
                </button>
              )}
            </div>
            <div className={`overflow-y-auto py-1 ${sidebar ? 'flex-1' : 'max-h-[60vh]'}`}>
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
              className="block text-center text-sm font-semibold py-2.5 mt-1 rounded-2xl hover:bg-careca/[0.05]">
              Ver todas
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
