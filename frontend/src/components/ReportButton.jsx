import { useState } from 'react';
import { api } from '../services/api.js';

// Denunciar post, comentário, usuário ou grupo
export default function ReportButton({ type, id, className = '' }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function send(e) {
    e.preventDefault();
    try {
      await api('/reports', { method: 'POST', body: { target_type: type, target_id: id, reason } });
      setDone(true);
      setOpen(false);
    } catch (err) {
      setError(err.message);
    }
  }

  if (done) return <span className={`text-xs text-careca/50 ${className}`}>Denúncia enviada ✓</span>;
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className={`text-xs text-careca/50 hover:text-red-600 ${className}`}>
        denunciar
      </button>
    );
  }
  return (
    <form onSubmit={send} className={`flex flex-col sm:flex-row gap-2 w-full ${className}`}>
      <input className="input !py-1.5 text-sm" placeholder="Qual o problema?" required autoFocus
        value={reason} onChange={(e) => setReason(e.target.value)} />
      <div className="flex gap-2">
        <button className="btn-brilho !px-3 !py-1 text-sm">Enviar</button>
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost !px-3 !py-1 text-sm">Cancelar</button>
      </div>
      {error && <p className="text-red-600 text-xs">{error}</p>}
    </form>
  );
}
