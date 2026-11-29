import { useEffect, useSyncExternalStore } from 'react';
import { api } from '../services/api.js';

// Contador de notificações não lidas compartilhado por toda a tela
// (sidebar, barra do celular...), com uma única busca periódica.
const POLL_MS = 20000;
export const NOTIF_EVENT = 'baldup:notificacoes';

let unread = 0;
const ouvintes = new Set();
let timer = null;

function avisar() { ouvintes.forEach((fn) => fn()); }

export function setUnread(valor) {
  unread = typeof valor === 'function' ? valor(unread) : valor;
  avisar();
}

export function loadUnread() {
  return api('/notifications/unread-count').then((d) => setUnread(d.unread)).catch(() => {});
}

// Avisa o contador que algo mudou (ex.: página de notificações marcou como lida)
export function refreshNotifications() {
  window.dispatchEvent(new Event(NOTIF_EVENT));
}

function iniciar() {
  loadUnread();
  timer = setInterval(() => { if (!document.hidden) loadUnread(); }, POLL_MS);
  document.addEventListener('visibilitychange', aoVoltar);
  window.addEventListener(NOTIF_EVENT, loadUnread);
}
function parar() {
  clearInterval(timer);
  timer = null;
  document.removeEventListener('visibilitychange', aoVoltar);
  window.removeEventListener(NOTIF_EVENT, loadUnread);
}
function aoVoltar() { if (!document.hidden) loadUnread(); }

function assinar(fn) {
  ouvintes.add(fn);
  if (ouvintes.size === 1) iniciar();
  return () => {
    ouvintes.delete(fn);
    if (ouvintes.size === 0) parar();
  };
}

export function useUnread() {
  const valor = useSyncExternalStore(assinar, () => unread);
  // Zera ao desmontar tudo (ex.: logout)
  useEffect(() => () => { if (ouvintes.size === 0) unread = 0; }, []);
  return valor;
}
