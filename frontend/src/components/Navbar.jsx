import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import Avatar from './Avatar.jsx';
import NotificationBell from './NotificationBell.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: '/feed', label: 'Feed' },
    { to: '/grupos', label: 'Grupos' },
    { to: '/ranking', label: 'Ranking' },
    { to: '/chat', label: 'Chat' },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
  ];
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-full font-medium ${isActive ? 'bg-brilho text-careca' : 'hover:text-brilho'}`;

  function sair() {
    logout();
    navigate('/');
  }

  return (
    <header className="tinta-fixa bg-careca text-creme sticky top-0 z-20 dark:border-b-2 dark:border-brilho/40">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to={user ? '/feed' : '/'} aria-label="Início"><Logo size={36} /></Link>

        <div className="flex items-center gap-1">
          {user && (
            <div className="hidden md:flex items-center gap-1 mr-2">
              {links.map((l) => <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>)}
            </div>
          )}
          <ThemeToggle />
          {user && <NotificationBell />}
          <div className="hidden md:flex items-center">
            {user ? (
              <>
                <Link to={`/perfil/${user.id}`} className="ml-2 flex items-center gap-2 hover:text-brilho" title="Meu perfil">
                  <Avatar user={user} size={34} className="!border-creme" />
                </Link>
                <button onClick={sair} className="ml-3 text-sm text-creme/70 hover:text-brilho">Sair</button>
              </>
            ) : (
              <Link to="/entrar" className="btn-brilho ml-3 !py-1.5">Entrar</Link>
            )}
          </div>
          <button className="md:hidden text-2xl w-10 h-10" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden flex flex-col gap-1 px-4 pb-4" onClick={() => setOpen(false)}>
          {user ? (
            <>
              {links.map((l) => <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>)}
              <NavLink to={`/perfil/${user.id}`} className={linkClass}>Meu perfil</NavLink>
              <button onClick={sair} className="text-left px-3 py-2 text-creme/70">Sair</button>
            </>
          ) : (
            <Link to="/entrar" className="btn-brilho mt-2">Entrar</Link>
          )}
        </div>
      )}
    </header>
  );
}
