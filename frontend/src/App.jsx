import { Routes, Route, Navigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Sidebar from './layout/Sidebar.jsx';
import { MobileTopBar, BottomNav } from './layout/MobileBars.jsx';
import { ComposeProvider } from './context/ComposeContext.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import { useAuth } from './context/AuthContext.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Feed from './pages/Feed.jsx';
import Profile from './pages/Profile.jsx';
import EditProfile from './pages/EditProfile.jsx';
import Groups from './pages/Groups.jsx';
import GroupPage from './pages/GroupPage.jsx';
import Chat from './pages/Chat.jsx';
import Admin from './pages/Admin.jsx';
import Notifications from './pages/Notifications.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Ranking from './pages/Ranking.jsx';

export default function App() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const priv = (el, admin) => <RequireAuth admin={admin}>{el}</RequireAuth>;

  const rotas = (
    <Routes location={location}>
      <Route path="/" element={user ? <Navigate to="/feed" replace /> : <Home />} />
      <Route path="/entrar" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
      <Route path="/esqueci-senha" element={<ForgotPassword />} />
      <Route path="/redefinir-senha" element={<ResetPassword />} />
      <Route path="/feed" element={priv(<Feed />)} />
      <Route path="/perfil/editar" element={priv(<EditProfile />)} />
      <Route path="/perfil/:id" element={priv(<Profile />)} />
      <Route path="/grupos" element={priv(<Groups />)} />
      <Route path="/grupos/:id" element={priv(<GroupPage />)} />
      <Route path="/ranking" element={priv(<Ranking />)} />
      <Route path="/chat" element={priv(<Chat />)} />
      <Route path="/chat/:userId" element={priv(<Chat />)} />
      <Route path="/notificacoes" element={priv(<Notifications />)} />
      <Route path="/admin" element={priv(<Admin />, true)} />
      <Route path="*" element={<ComingSoon title="Página não encontrada" emoji="🫥" />} />
    </Routes>
  );

  // Cada página entra com um leve deslize (a conversa do chat não recarrega a animação)
  const chave = location.pathname.startsWith('/chat') ? '/chat' : location.pathname;
  const pagina = (
    <motion.div key={chave} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
      {rotas}
    </motion.div>
  );

  if (loading) return null;

  return (
    <MotionConfig reducedMotion="user">
      {user ? (
        <ComposeProvider>
          <Sidebar />
          <MobileTopBar />
          <main className="md:pl-20 xl:pl-64 min-h-screen">
            <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-4 md:pt-8 pb-28 md:pb-10">{pagina}</div>
          </main>
          <BottomNav />
        </ComposeProvider>
      ) : (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6">{pagina}</main>
          <footer className="text-center text-sm py-6 text-careca/50">
            baldUp © {new Date().getFullYear()} · feito com brilho e zero fios ✨
          </footer>
        </div>
      )}
    </MotionConfig>
  );
}
