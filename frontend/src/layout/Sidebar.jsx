import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Plus } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import Avatar from '../components/Avatar.jsx';
import NotificationBell from '../components/NotificationBell.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCompose } from '../context/ComposeContext.jsx';
import { navItems } from './navItems.js';

// Menu lateral fixo (computador e tablet). Em telas médias vira só ícones.
export default function Sidebar() {
  const { user, isAdmin, logout } = useAuth();
  const abrirCompose = useCompose();
  const navigate = useNavigate();

  function sair() {
    logout();
    navigate('/');
  }

  const item = (compacto) => ({ isActive }) =>
    `group relative flex items-center gap-4 rounded-2xl p-3 transition hover:bg-careca/[0.06] ${compacto ? 'justify-center' : ''} ${isActive ? 'font-bold' : 'font-medium'}`;

  const conteudo = (compacto) => (
    <>
      <Link to="/feed" aria-label="Início" className={`mb-6 mt-2 ${compacto ? 'mx-auto' : 'px-3'}`}>
        <Logo size={compacto ? 40 : 38} showText={!compacto} />
      </Link>

      <nav className="flex flex-col gap-1">
        {navItems(isAdmin).map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={item(compacto)} title={compacto ? label : undefined}>
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span layoutId={`nav-ativo-${compacto}`} className="absolute inset-0 rounded-2xl bg-brilho/15 dark:bg-brilho/10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
                )}
                <Icon size={26} strokeWidth={isActive ? 2.5 : 2}
                  className={`relative transition group-hover:scale-110 ${isActive ? 'text-brilho-escuro dark:text-brilho' : ''}`} />
                {!compacto && <span className="relative text-[15px]">{label}</span>}
              </>
            )}
          </NavLink>
        ))}
        <NotificationBell variante="sidebar" compacto={compacto} />
        <NavLink to={`/perfil/${user.id}`} className={item(compacto)} title={compacto ? 'Perfil' : undefined}>
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span layoutId={`nav-ativo-${compacto}`} className="absolute inset-0 rounded-2xl bg-brilho/15 dark:bg-brilho/10"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
              )}
              <span className="relative transition group-hover:scale-110">
                <Avatar user={user} size={26} className={isActive ? 'ring-2 ring-brilho ring-offset-2 ring-offset-superficie' : ''} />
              </span>
              {!compacto && <span className="relative text-[15px]">Perfil</span>}
            </>
          )}
        </NavLink>
      </nav>

      <button onClick={abrirCompose}
        className={`btn-brilho mt-5 !py-3 ${compacto ? '!px-0 w-12 h-12 mx-auto' : 'w-full text-[15px]'}`}
        aria-label="Novo post" title="Novo post">
        <Plus size={22} strokeWidth={2.6} /> {!compacto && 'Novo post'}
      </button>

      <div className="mt-auto flex flex-col gap-1 pt-6">
        <ThemeToggle variante="sidebar" compacto={compacto} />
        <button onClick={sair} title="Sair"
          className={`flex items-center gap-4 rounded-2xl p-3 font-medium text-careca/70 transition hover:bg-red-500/10 hover:text-red-600 ${compacto ? 'justify-center' : ''}`}>
          <LogOut size={24} /> {!compacto && <span className="text-[15px]">Sair</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Tablet: só ícones */}
      <aside className="hidden md:flex xl:hidden fixed inset-y-0 left-0 z-40 w-20 flex-col px-3 py-4 border-r border-careca/[0.07] bg-superficie/80 backdrop-blur-xl">
        {conteudo(true)}
      </aside>
      {/* Computador: ícones + textos */}
      <aside className="hidden xl:flex fixed inset-y-0 left-0 z-40 w-64 flex-col px-4 py-5 border-r border-careca/[0.07] bg-superficie/80 backdrop-blur-xl">
        {conteudo(false)}
      </aside>
    </>
  );
}
