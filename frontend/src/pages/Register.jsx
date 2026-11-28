import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, setToken } from '../services/api.js';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { token } = await api('/auth/register', { method: 'POST', body: form });
      setToken(token);
      navigate('/feed');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="max-w-md mx-auto card mt-6">
      <h1 className="text-3xl font-extrabold mb-1">Criar conta</h1>
      <p className="text-careca/70 mb-6">Cabelo não é requisito. Muito pelo contrário. 😄</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className="input" placeholder="Nome" required value={form.name} onChange={set('name')} />
        <input className="input" type="email" placeholder="E-mail" required value={form.email} onChange={set('email')} />
        <input className="input" type="password" placeholder="Senha (mín. 6)" minLength={6} required
          value={form.password} onChange={set('password')} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn-brilho">Cadastrar</button>
      </form>
      <p className="text-sm mt-4 text-center">
        Já tem conta? <Link to="/entrar" className="font-semibold underline">Entrar</Link>
      </p>
    </section>
  );
}
