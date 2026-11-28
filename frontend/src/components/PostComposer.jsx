import { useState } from 'react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from './Avatar.jsx';
import ImageButton from './ImageButton.jsx';

const PLACEHOLDERS = [
  'O que está refletindo hoje?',
  'Conta aí, como tá o brilho?',
  'Alguma dica de protetor solar?',
  'Solta o verbo, careca!',
];

export default function PostComposer({ groupId, onCreated }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [placeholder] = useState(() => PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)]);

  async function publish(e) {
    e.preventDefault();
    if (!content.trim() && !image) return;
    setSending(true);
    setError('');
    try {
      const post = await api('/posts', { method: 'POST', body: { content, image_url: image, group_id: groupId } });
      setContent('');
      setImage(null);
      onCreated?.(post);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={publish} className="card flex flex-col gap-3">
      <div className="flex gap-3">
        <Avatar user={user} size={40} />
        <textarea className="input min-h-20 resize-y" placeholder={placeholder} maxLength={2000}
          value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      {image && (
        <div className="relative">
          <img src={image} alt="" className="rounded-xl border-2 border-careca max-h-72 w-full object-cover" />
          <button type="button" onClick={() => setImage(null)} aria-label="Remover foto"
            className="absolute top-2 right-2 bg-careca text-creme rounded-full w-8 h-8">✕</button>
        </div>
      )}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <div className="flex justify-between items-center">
        <ImageButton onUploaded={setImage} onError={setError} />
        <button className="btn-brilho" disabled={sending || (!content.trim() && !image)}>
          {sending ? 'Publicando...' : 'Publicar'}
        </button>
      </div>
    </form>
  );
}
