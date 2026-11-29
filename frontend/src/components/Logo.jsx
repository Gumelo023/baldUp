import { useRef } from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.svg';
import { festa } from '../utils/efeitos.js';

// Logo do baldUp. Segredo: clique 5 vezes seguidas na careca. 🤫
export default function Logo({ size = 40, showText = true, className = '' }) {
  const cliques = useRef([]);

  function clique() {
    const agora = Date.now();
    cliques.current = [...cliques.current.filter((t) => agora - t < 2000), agora];
    if (cliques.current.length >= 5) {
      cliques.current = [];
      festa();
    }
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`} onClick={clique}>
      <motion.img
        src={logo} alt="" width={size} height={size}
        whileHover={{ rotate: [0, -12, 10, -6, 0], scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.6 }}
        className="drop-shadow-[0_4px_12px_rgba(245,183,0,0.45)]"
      />
      {showText && (
        <span className="font-display font-extrabold text-2xl tracking-tight leading-none">
          bald<span className="titulo-ouro">Up</span>
        </span>
      )}
    </span>
  );
}
