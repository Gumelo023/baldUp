import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { frase, TEMA_ESCURO, TEMA_CLARO } from '../utils/funny.js';

// Botão do cabeçalho: apaga/acende a luz e solta uma piadinha.
export default function ThemeToggle() {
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

  return (
    <>
      <button
        onClick={clicar}
        className="relative w-10 h-10 grid place-items-center rounded-full text-xl transition hover:bg-creme/10"
        title={titulo}
        aria-label={titulo}
        aria-pressed={escuro}
      >
        <span key={escuro ? 'lua' : 'sol'} className="inline-block animate-[sininho_0.6s_ease-in-out_1]">
          {escuro ? '🌙' : '💡'}
        </span>
      </button>
      {aviso && (
        <div
          key={aviso.id}
          role="status"
          className="fixed left-1/2 bottom-6 z-50 max-w-[calc(100vw-2rem)] w-max rounded-full border-2 border-brilho bg-noite text-luz px-5 py-2.5 text-sm font-semibold shadow-[0_0_24px_rgba(245,183,0,0.45)] animate-[aviso-tema_2.6s_ease-in-out_forwards]"
        >
          {aviso.texto}
        </div>
      )}
    </>
  );
}
