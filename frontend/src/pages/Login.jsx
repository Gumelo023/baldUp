import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  if (user) return <Navigate to="/feed" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from || '/feed', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-4xl font-extrabold mb-1">Entrar</h1>
      <p className="text-careca/70 mb-6">Bem-vindo de volta, brilhante. 🌟</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className="input" type="email" placeholder="E-mail" required autoComplete="email"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Senha" required autoComplete="current-password"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <Link to="/esqueci-senha" className="text-sm font-semibold text-careca/60 hover:text-careca self-end -mt-2">
          Esqueci minha senha
        </Link>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn-brilho !py-3 text-base mt-1" disabled={sending}>{sending ? 'Entrando...' : 'Entrar'}</button>
      </form>
      <p className="text-sm mt-4 text-center">
        Ainda não tem conta? <Link to="/cadastro" className="font-semibold text-brilho-escuro dark:text-brilho hover:underline">Cadastre-se</Link>
      </p>
    </AuthLayout>
  );
}
