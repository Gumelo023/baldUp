import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Feed from './pages/Feed.jsx';
import Profile from './pages/Profile.jsx';
import ComingSoon from './pages/ComingSoon.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/entrar" element={<Login />} />
          <Route path="/cadastro" element={<Register />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/perfil/:id" element={<Profile />} />
          <Route path="/chat" element={<ComingSoon title="Chat privado" />} />
          <Route path="/grupos" element={<ComingSoon title="Grupos e comunidades" />} />
          <Route path="/admin" element={<ComingSoon title="Painel admin" />} />
          <Route path="*" element={<ComingSoon title="Página não encontrada" emoji="🫥" />} />
        </Routes>
      </main>
      <footer className="text-center text-sm py-6 text-careca/60">
        baldUp © {new Date().getFullYear()} — feito com brilho e zero fios ✨
      </footer>
    </div>
  );
}
