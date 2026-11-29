import { Home, Users, Trophy, MessageCircle, Shield } from 'lucide-react';

// Itens do menu principal (sidebar no computador)
export function navItems(isAdmin) {
  return [
    { to: '/feed', label: 'Início', icon: Home },
    { to: '/grupos', label: 'Grupos', icon: Users },
    { to: '/ranking', label: 'Ranking', icon: Trophy },
    { to: '/chat', label: 'Mensagens', icon: MessageCircle },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin', icon: Shield }] : []),
  ];
}
