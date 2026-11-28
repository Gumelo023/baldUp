import { useState } from 'react';
import { LOADING, frase } from '../utils/funny.js';

// Estado de carregamento com uma frase engraçada aleatória (fixa enquanto o componente vive)
export default function Loading({ small = false, className = '' }) {
  const [texto] = useState(() => frase(LOADING));
  return (
    <p role="status" className={`flex items-center justify-center gap-2 text-careca/60 ${small ? 'text-sm py-1' : 'py-10'} ${className}`}>
      <span className="inline-block animate-reluz text-brilho" aria-hidden="true">✦</span>
      {texto}
    </p>
  );
}
