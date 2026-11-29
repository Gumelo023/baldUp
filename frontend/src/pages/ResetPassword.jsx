import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api.js';
import AuthLayout from '../components/AuthLayout.jsx';
import Loading from '../components/Loading.jsx';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const navigate = useNavigate();
  const [status, setStatus] = useState('checking'); // checking | ok | invalid | done
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!token) { setStatus('invalid'); return; }
    api(`/auth/reset-password?token=${encodeURIComponent(token)}`)
      .then(() => setStatus('ok'))
      .catch((err) => { setError(err.message); setStatus('invalid'); });
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('As senhas não batem. Confere aí com calma.');
      return;
    }
    setSending(true);
    try {
      await api('/auth/reset-password', { method: 'POST', body: { token, password: form.password } });
      setStatus('done');
      setTimeout(() => navigate('/entrar', { replace: true }), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  if (status === 'checking') return <Loading />;

  return (
    <AuthLayout>
      <h1 className="text-3xl font-extrabold mb-1">Nova senha</h1>

      {status === 'invalid' && (
        <>
          <p className="text-5xl text-center my-4">🫥</p>
          <p className="mb-6">{error || 'Esse link não é válido. Peça um novo, que sai rapidinho.'}</p>
          <Link to="/esqueci-senha" className="btn-brilho w-full">Pedir outro link</Link>
        </>
      )}

      {status === 'done' && (
        <>
          <p className="text-5xl text-center my-4">🌟</p>
          <p className="mb-6">Senha nova, brilho novo! Levando você para o login...</p>
          <Link to="/entrar" className="btn-brilho w-full">Entrar agora</Link>
        </>
      )}

      {status === 'ok' && (
        <>
          <p className="text-careca/70 mb-6">Escolhe uma senha nova. Lisa por fora, forte por dentro. 💪</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input className="input" type="password" placeholder="Nova senha (mín. 6 caracteres)" required minLength={6}
              autoComplete="new-password" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <input className="input" type="password" placeholder="Repita a nova senha" required minLength={6}
              autoComplete="new-password" value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button className="btn-brilho" disabled={sending}>{sending ? 'Salvando...' : 'Salvar nova senha'}</button>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
