import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Users, MessageCircle, Plus, Trophy } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import Avatar from '../components/Avatar.jsx';
import NotificationBell from '../components/NotificationBell.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import LogoutButton from '../components/LogoutButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCompose } from '../context/ComposeContext.jsx';

// Barra de cima no celular (logo + atalhos)
export function MobileTopBar() {
  return (
    <header className="md:hidden sticky top-0 z-40 h-14 px-3 flex items-center justify-between bg-superficie/80 backdrop-blur-xl border-b border-careca/[0.07]">
      <Link to="/feed" aria-label="Início"><Logo size={30} /></Link>
      <div className="flex items-center">
        <Link to="/ranking" aria-label="Ranking" className="w-10 h-10 grid place-items-center rounded-full hover:bg-careca/[0.08]">
          <Trophy size={22} />
        </Link>
        <ThemeToggle />
        <NotificationBell />
        <LogoutButton />
      </div>
    </header>
  );
}

// Navegação de baixo no celular, estilo app
export function BottomNav() {
  const { user } = useAuth();
  const abrirCompose = useCompose();

  const itens = [
    { to: '/feed', label: 'Início', icon: Home },
    { to: '/grupos', label: 'Grupos', icon: Users },
    null, // botão +
    { to: '/chat', label: 'Mensagens', icon: MessageCircle },
    { to: `/perfil/${user.id}`, label: 'Perfil', avatar: true },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-superficie/85 backdrop-blur-xl border-t border-careca/[0.07] pb-seguro">
      <ul className="grid grid-cols-5 h-16">
        {itens.map((it) => it === null ? (
          <li key="mais" className="grid place-items-center">
            <motion.button onClick={abrirCompose} aria-label="Novo post" whileTap={{ scale: 0.85, rotate: 90 }}
              className="reflexo w-12 h-12 -mt-5 rounded-2xl bg-ouro text-noite grid place-items-center shadow-botao ring-4 ring-creme">
              <Plus size={26} strokeWidth={2.6} />
            </motion.button>
          </li>
        ) : (
          <li key={it.to}>
            <NavLink to={it.to} aria-label={it.label} className="h-full flex flex-col items-center justify-center gap-0.5 relative">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId="bottom-ativo" className="absolute top-0 h-[3px] w-8 rounded-full bg-ouro"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
                  )}
                  <motion.span whileTap={{ scale: 0.8 }} className={isActive ? 'text-brilho-escuro dark:text-brilho' : 'text-careca/70'}>
                    {it.avatar
                      ? <Avatar user={user} size={26} className={isActive ? 'ring-2 ring-brilho ring-offset-2 ring-offset-superficie' : ''} />
                      : <it.icon size={25} strokeWidth={isActive ? 2.5 : 2} />}
                  </motion.span>
                  <span className={`text-[10px] ${isActive ? 'font-bold' : 'text-careca/60'}`}>{it.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
