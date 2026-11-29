import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

// Cabeçalho das páginas públicas (início, entrar, cadastro)
export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-creme/70 backdrop-blur-xl border-b border-careca/[0.06]">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" aria-label="Início"><Logo size={36} /></Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/entrar" className="btn-ghost !py-2 hidden sm:inline-flex">Entrar</Link>
          <Link to="/cadastro" className="btn-brilho !py-2">Criar conta</Link>
        </div>
      </nav>
    </header>
  );
}
