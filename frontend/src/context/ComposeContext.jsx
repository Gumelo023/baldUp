import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import PostComposer from '../components/PostComposer.jsx';

// Janela "Novo post" que abre de qualquer lugar (botão + do menu).
// Quando publica, avisa o feed pelo evento "baldup:novo-post".
const ComposeContext = createContext(() => {});
export const NOVO_POST = 'baldup:novo-post';

export function ComposeProvider({ children }) {
  const [aberto, setAberto] = useState(false);
  const abrir = useCallback(() => setAberto(true), []);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e) => { if (e.key === 'Escape') setAberto(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [aberto]);

  function criado(post) {
    window.dispatchEvent(new CustomEvent(NOVO_POST, { detail: post }));
    setAberto(false);
  }

  return (
    <ComposeContext.Provider value={abrir}>
      {children}
      <AnimatePresence>
        {aberto && (
          <motion.div className="fixed inset-0 z-[70] grid place-items-center p-3 sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-noite/60 backdrop-blur-sm" onClick={() => setAberto(false)} />
            <motion.div role="dialog" aria-modal="true" aria-label="Novo post"
              className="relative w-full max-w-xl"
              initial={{ y: 40, scale: 0.95, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 30, scale: 0.97, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
              <div className="flex items-center justify-between mb-2 px-1 text-white">
                <h2 className="font-display font-bold text-xl">Novo post ✨</h2>
                <button onClick={() => setAberto(false)} aria-label="Fechar"
                  className="w-9 h-9 grid place-items-center rounded-full bg-white/15 hover:bg-white/25"><X size={18} /></button>
              </div>
              <PostComposer autoFocus onCreated={criado} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ComposeContext.Provider>
  );
}

export const useCompose = () => useContext(ComposeContext);
