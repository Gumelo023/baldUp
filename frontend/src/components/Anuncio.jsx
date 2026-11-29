import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Tv, Megaphone } from 'lucide-react';
import { RESPOSTAS_CTA, RESPOSTAS_FECHAR } from '../utils/anuncios.js';
import { frase } from '../utils/funny.js';
import { brilhar } from '../utils/efeitos.js';

const TEMPO_CENA = 2600;

// Cenas do "comercial" trocando sozinhas, com barrinhas de progresso no topo
function Comercial({ cenas, tinta }) {
  const [cena, setCena] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const t = setTimeout(() => setCena((c) => (c + 1) % cenas.length), TEMPO_CENA);
    return () => clearTimeout(t);
  }, [cena, pausado, cenas.length]);

  return (
    <div className="absolute inset-0 flex flex-col" onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}
      onClick={() => setCena((c) => (c + 1) % cenas.length)} role="button" aria-label="Próxima cena do comercial" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setCena((c) => (c + 1) % cenas.length)}>
      <div className="flex gap-1 p-3 pr-12">
        {cenas.map((_, i) => (
          <span key={i} className="h-1 flex-1 rounded-full overflow-hidden" style={{ background: `${tinta}40` }}>
            {i <= cena && (
              <motion.span className="block h-full rounded-full" style={{ background: tinta }}
                initial={{ width: i < cena ? '100%' : '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: i < cena || pausado ? 0 : TEMPO_CENA / 1000, ease: 'linear' }} />
            )}
          </span>
        ))}
      </div>
      <div className="flex-1 grid place-items-center px-6 pb-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={cena} initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }} transition={{ duration: 0.35 }}>
            <motion.div className="text-6xl mb-3" animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
              {cenas[cena].emoji}
            </motion.div>
            <p className="font-display font-extrabold text-xl sm:text-2xl leading-tight drop-shadow-sm">{cenas[cena].texto}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Arte estática do anúncio: emoji gigante + nome da marca
function Arte({ anuncio, compacto }) {
  return (
    <div className="absolute inset-0 grid place-items-center text-center px-4">
      <div>
        <motion.div className={compacto ? 'text-5xl' : 'text-7xl'} animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
          {anuncio.emoji}
        </motion.div>
        <p className={`font-display font-extrabold tracking-tight leading-none mt-2 ${compacto ? 'text-2xl' : 'text-4xl'}`}>{anuncio.marca}</p>
        <p className="text-xs font-semibold uppercase tracking-widest opacity-80 mt-1">{anuncio.produto}</p>
      </div>
    </div>
  );
}

// Anúncio paródia. variante "feed" (no meio dos posts) ou "lateral" (coluna da direita).
export default function Anuncio({ anuncio, variante = 'feed' }) {
  const [fechado, setFechado] = useState(false);
  const [aviso, setAviso] = useState(null);
  const timer = useRef(null);
  const compacto = variante === 'lateral';
  const comercial = !compacto && anuncio.cenas?.length > 0;

  useEffect(() => () => clearTimeout(timer.current), []);

  function avisar(texto) {
    setAviso({ texto, id: Date.now() });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAviso(null), 2600);
  }

  function comprar(e) {
    brilhar(e.currentTarget, { particulas: 40 });
    avisar(frase(RESPOSTAS_CTA));
  }

  function fechar() {
    setFechado(true);
    avisar(frase(RESPOSTAS_FECHAR));
  }

  return (
    <>
      <AnimatePresence initial={false}>
        {!fechado && (
          <motion.article className="card !p-0 overflow-hidden" aria-label={`Anúncio de mentirinha: ${anuncio.marca}`}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }} transition={{ duration: 0.3 }}>
            <div className={`flex items-center gap-2 ${compacto ? 'px-3 py-2' : 'px-4 py-3'}`}>
              <span className="w-8 h-8 shrink-0 rounded-full grid place-items-center text-base" style={{ background: anuncio.fundo }} aria-hidden="true">
                {anuncio.emoji}
              </span>
              <div className="flex-1 min-w-0 leading-tight">
                <p className="font-bold text-sm truncate">{anuncio.marca}</p>
                <p className="text-[11px] text-careca/50 flex items-center gap-1">
                  {comercial ? <Tv size={11} /> : <Megaphone size={11} />}
                  {comercial ? 'Intervalo comercial' : 'Patrocinado'} · de mentirinha
                </p>
              </div>
              <button onClick={fechar} aria-label="Fechar anúncio" title="Fechar anúncio"
                className="w-8 h-8 grid place-items-center rounded-full text-careca/50 hover:bg-careca/[0.08] hover:text-careca transition">
                <X size={16} />
              </button>
            </div>

            <div className={`relative reflexo ${compacto ? 'h-40' : 'h-64 sm:h-72'}`} style={{ background: anuncio.fundo, color: anuncio.tinta }}>
              {comercial ? <Comercial cenas={anuncio.cenas} tinta={anuncio.tinta} /> : <Arte anuncio={anuncio} compacto={compacto} />}
              {comercial && (
                <span className="absolute top-2.5 right-3 text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5"
                  style={{ background: `${anuncio.tinta}26` }}>
                  {anuncio.marca}
                </span>
              )}
            </div>

            <div className={compacto ? 'p-3' : 'p-4'}>
              <p className={`font-semibold leading-snug ${compacto ? 'text-sm' : ''}`}>{anuncio.slogan}</p>
              <p className="text-[11px] text-careca/50 mt-1">{anuncio.letrinhas}</p>
              <button onClick={comprar} className={`btn-brilho w-full mt-3 ${compacto ? '!py-2 text-sm' : ''}`}>{anuncio.cta}</button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
      {aviso && (
        <div key={aviso.id} role="status"
          className="fixed left-1/2 bottom-24 md:bottom-6 z-[60] max-w-[calc(100vw-2rem)] w-max rounded-full border border-brilho/60 bg-noite text-luz px-5 py-2.5 text-sm font-semibold shadow-[0_0_30px_rgba(245,183,0,0.45)] animate-[aviso-tema_2.6s_ease-in-out_forwards]">
          {aviso.texto}
        </div>
      )}
    </>
  );
}
