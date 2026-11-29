import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';
import { frase, TEMA_ESCURO, TEMA_CLARO } from '../utils/funny.js';

// Botão que apaga/acende a luz e solta uma piadinha.
// variante "icone": botão redondo. "sidebar": item do menu lateral com interruptor.
export default function ThemeToggle({ variante = 'icone', compacto = false }) {
  const { escuro, alternar } = useTheme();
  const [aviso, setAviso] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function clicar() {
    alternar();
    setAviso({ texto: frase(escuro ? TEMA_CLARO : TEMA_ESCURO), id: Date.now() });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAviso(null), 2600);
  }

  const titulo = escuro ? 'Acender a luz (a careca volta a ofuscar)' : 'Apagar a luz: modo careca à noite';
  const icone = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={escuro ? 'lua' : 'sol'}
        initial={{ rotate: -90, scale: 0, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 90, scale: 0, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className="inline-block"
      >
        {escuro ? '🌙' : '💡'}
      </motion.span>
    </AnimatePresence>
  );

  return (
    <>
      {variante === 'sidebar' ? (
        <button onClick={clicar} title={titulo} aria-label={titulo} aria-pressed={escuro}
          className={`w-full flex items-center gap-4 rounded-2xl p-3 font-medium transition hover:bg-careca/[0.06] ${compacto ? 'justify-center' : ''}`}>
          <span className="text-2xl w-[26px] grid place-items-center">{icone}</span>
          {!compacto && (
            <>
              <span className="text-[15px] flex-1 text-left">{escuro ? 'Modo noite' : 'Modo dia'}</span>
              <span className={`w-10 h-6 rounded-full p-0.5 transition-colors ${escuro ? 'bg-brilho' : 'bg-careca/15'}`}>
                <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className={`block w-5 h-5 rounded-full bg-white shadow ${escuro ? 'ml-auto' : ''}`} />
              </span>
            </>
          )}
        </button>
      ) : (
        <button onClick={clicar} title={titulo} aria-label={titulo} aria-pressed={escuro}
          className="relative w-10 h-10 grid place-items-center rounded-full text-xl transition hover:bg-careca/[0.08]">
          {icone}
        </button>
      )}
      {aviso && (
        <div
          key={aviso.id}
          role="status"
          className="fixed left-1/2 bottom-24 md:bottom-6 z-[60] max-w-[calc(100vw-2rem)] w-max rounded-full border border-brilho/60 bg-noite text-luz px-5 py-2.5 text-sm font-semibold shadow-[0_0_30px_rgba(245,183,0,0.45)] animate-[aviso-tema_2.6s_ease-in-out_forwards]"
        >
          {aviso.texto}
        </div>
      )}
    </>
  );
}
