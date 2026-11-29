import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Smile, X, Send } from 'lucide-react';
import { api, uploadImage } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { festa } from '../utils/efeitos.js';
import Avatar from './Avatar.jsx';

const PLACEHOLDERS = [
  'O que está refletindo hoje?',
  'Conta aí, como tá o brilho?',
  'Alguma dica de protetor solar?',
  'Solta o verbo, careca!',
];
const EMOJIS = ['✨', '😎', '🪒', '☀️', '🧴', '🥚', '🌬️', '💛', '😂', '🔥'];
const MAX = 2000;

// Caixa de novo post. "compacto" mostra só uma linha até a pessoa clicar.
export default function PostComposer({ groupId, onCreated, autoFocus = false, compacto = false }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [aberto, setAberto] = useState(!compacto);
  const [emojis, setEmojis] = useState(false);
  const [placeholder] = useState(() => PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)]);
  const texto = useRef(null);
  const arquivo = useRef(null);

  useEffect(() => { if (autoFocus) texto.current?.focus(); }, [autoFocus]);

  // Caixa de texto cresce conforme a pessoa escreve
  useEffect(() => {
    const el = texto.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 320)}px`;
  }, [content, aberto]);

  async function escolherFoto(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      setImage(await uploadImage(file));
      setAberto(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  function addEmoji(em) {
    setContent((c) => (c + em).slice(0, MAX));
    texto.current?.focus();
  }

  async function publish(e) {
    e.preventDefault();
    if (!content.trim() && !image) return;
    setSending(true);
    setError('');
    try {
      const post = await api('/posts', { method: 'POST', body: { content, image_url: image, group_id: groupId } });
      setContent('');
      setImage(null);
      setEmojis(false);
      if (compacto) setAberto(false);
      festa();
      onCreated?.(post);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  const pode = (content.trim() || image) && !sending;
  const usado = content.length / MAX;

  return (
    <form onSubmit={publish} className="card flex flex-col gap-3">
      <input ref={arquivo} type="file" accept="image/jpeg,image/png,image/gif,image/webp" hidden onChange={escolherFoto} />
      <div className="flex gap-3 items-start">
        <Avatar user={user} size={42} />
        {aberto ? (
          <textarea ref={texto} rows={2} className="flex-1 bg-transparent resize-none outline-none text-lg placeholder:text-careca/40 pt-1.5 min-h-[3.5rem]"
            placeholder={placeholder} maxLength={MAX} value={content} onChange={(e) => setContent(e.target.value)} />
        ) : (
          <button type="button" onClick={() => { setAberto(true); setTimeout(() => texto.current?.focus(), 0); }}
            className="flex-1 text-left rounded-full bg-careca/[0.05] hover:bg-careca/[0.09] transition px-5 py-2.5 text-careca/50">
            {placeholder}
          </button>
        )}
      </div>

      <AnimatePresence>
        {image && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="relative">
            <img src={image} alt="" className="rounded-2xl max-h-80 w-full object-cover" />
            <button type="button" onClick={() => setImage(null)} aria-label="Remover foto"
              className="absolute top-2 right-2 bg-noite/70 backdrop-blur text-white rounded-full w-8 h-8 grid place-items-center hover:bg-noite">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {emojis && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="flex flex-wrap gap-1 overflow-hidden">
            {EMOJIS.map((em, i) => (
              <motion.button key={em} type="button" onClick={() => addEmoji(em)}
                initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: i * 0.02 } }}
                whileHover={{ scale: 1.3, rotate: -8 }} whileTap={{ scale: 0.8 }}
                className="text-2xl w-10 h-10 rounded-xl hover:bg-careca/[0.06]">{em}</motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex items-center gap-1 border-t border-careca/[0.07] pt-3">
        <button type="button" onClick={() => arquivo.current.click()} disabled={uploading}
          className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 transition">
          <ImagePlus size={20} /> <span className="hidden sm:inline">{uploading ? 'Enviando...' : 'Foto'}</span>
        </button>
        <button type="button" onClick={() => { setEmojis((v) => !v); setAberto(true); }}
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-brilho-escuro dark:text-brilho hover:bg-brilho/15 transition ${emojis ? 'bg-brilho/15' : ''}`}>
          <Smile size={20} /> <span className="hidden sm:inline">Emoji</span>
        </button>

        <div className="ml-auto flex items-center gap-3">
          {content.length > 0 && (
            <svg width="26" height="26" viewBox="0 0 36 36" className="-rotate-90" aria-label={`${content.length} de ${MAX} caracteres`}>
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" className="stroke-careca/10" />
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" strokeLinecap="round"
                stroke={usado > 0.9 ? '#ef4444' : '#F5B700'} strokeDasharray={`${usado * 94.2} 94.2`} />
            </svg>
          )}
          <button className="btn-brilho !px-5 !py-2" disabled={!pode}>
            <Send size={16} /> {sending ? 'Publicando...' : 'Publicar'}
          </button>
        </div>
      </div>
    </form>
  );
}
