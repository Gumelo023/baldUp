import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (user && !sending) return <Navigate to="/feed" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await register(form.name, form.email, form.password);
      // Manda completar o perfil logo de cara
      navigate('/perfil/editar?novo=1', { replace: true });
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-4xl font-extrabold mb-1">Criar conta</h1>
      <p className="text-careca/70 mb-6">Cabelo não é requisito. Muito pelo contrário. 😄</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className="input" placeholder="Nome" required value={form.name} onChange={set('name')} autoComplete="name" />
        <input className="input" type="email" placeholder="E-mail" required value={form.email} onChange={set('email')} autoComplete="email" />
        <input className="input" type="password" placeholder="Senha (mín. 6)" minLength={6} required
          value={form.password} onChange={set('password')} autoComplete="new-password" />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn-brilho !py-3 text-base mt-1" disabled={sending}>{sending ? 'Criando...' : 'Cadastrar'}</button>
      </form>
      <p className="text-sm mt-4 text-center">
        Já tem conta? <Link to="/entrar" className="font-semibold text-brilho-escuro dark:text-brilho hover:underline">Entrar</Link>
      </p>
    </AuthLayout>
  );
}
