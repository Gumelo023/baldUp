import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';

const links = [
  { to: '/feed', label: 'Feed' },
  { to: '/grupos', label: 'Grupos' },
  { to: '/chat', label: 'Chat' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-full font-medium ${isActive ? 'bg-brilho text-careca' : 'hover:text-brilho'}`;

  return (
    <header className="bg-careca text-creme sticky top-0 z-10">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" aria-label="Início"><Logo size={36} /></Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>)}
          <Link to="/entrar" className="btn-brilho ml-3 !py-1.5">Entrar</Link>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {open && (
        <div className="md:hidden flex flex-col gap-1 px-4 pb-4" onClick={() => setOpen(false)}>
          {links.map((l) => <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>)}
          <Link to="/entrar" className="btn-brilho mt-2">Entrar</Link>
        </div>
      )}
    </header>
  );
}
