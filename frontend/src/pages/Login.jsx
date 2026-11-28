import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, setToken } from '../services/api.js';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { token } = await api('/auth/login', { method: 'POST', body: form });
      setToken(token);
      navigate('/feed');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="max-w-md mx-auto card mt-6">
      <h1 className="text-3xl font-extrabold mb-1">Entrar</h1>
      <p className="text-careca/70 mb-6">Bem-vindo de volta, brilhante. 🌟</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className="input" type="email" placeholder="E-mail" required
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Senha" required
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn-brilho">Entrar</button>
      </form>
      <p className="text-sm mt-4 text-center">
        Ainda não tem conta? <Link to="/cadastro" className="font-semibold underline">Cadastre-se</Link>
      </p>
    </section>
  );
}
