import { useRef, useState } from 'react';
import { uploadImage } from '../services/api.js';

// Botão que escolhe uma imagem, envia para o servidor e devolve a URL
export default function ImageButton({ onUploaded, onError, children = '📷 Foto', className = 'btn-ghost !px-3 !py-1.5 text-sm' }) {
  const input = useRef(null);
  const [sending, setSending] = useState(false);

  async function handleChange(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setSending(true);
    try {
      onUploaded(await uploadImage(file));
    } catch (err) {
      onError?.(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/gif,image/webp" hidden onChange={handleChange} />
      <button type="button" className={className} onClick={() => input.current.click()} disabled={sending}>
        {sending ? 'Enviando...' : children}
      </button>
    </>
  );
}
