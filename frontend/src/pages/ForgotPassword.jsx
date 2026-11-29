import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import AuthLayout from '../components/AuthLayout.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      const { message } = await api('/auth/forgot-password', { method: 'POST', body: { email } });
      setDone(message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-extrabold mb-1">Esqueci minha senha</h1>
      {done ? (
        <>
          <p className="text-5xl text-center my-4">📬</p>
          <p className="mb-6">{done}</p>
          <Link to="/entrar" className="btn-ghost w-full">Voltar para o login</Link>
        </>
      ) : (
        <>
          <p className="text-careca/70 mb-6">
            Acontece nas melhores cabeças. 🧠✨ Manda seu e-mail que a gente envia um link para criar uma senha nova.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input className="input" type="email" placeholder="E-mail da conta" required autoComplete="email"
              value={email} onChange={(e) => setEmail(e.target.value)} />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button className="btn-brilho" disabled={sending}>{sending ? 'Polindo o link...' : 'Enviar link'}</button>
          </form>
          <p className="text-sm mt-4 text-center">
            Lembrou? <Link to="/entrar" className="font-semibold text-brilho-escuro dark:text-brilho hover:underline">Entrar</Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
}
