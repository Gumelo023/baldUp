import { useState } from 'react';
import { EMPTY, frase } from '../utils/funny.js';

// Estado vazio engraçado: uma piada aleatória + uma dica do que fazer (children)
export default function EmptyState({ children, small = false, className = '' }) {
  const [piada] = useState(() => frase(EMPTY));
  return (
    <div className={`text-center text-careca/60 ${small ? 'text-sm' : 'py-8'} ${className}`}>
      <p className="font-semibold text-careca/80">{piada}</p>
      {children && <p className="mt-1">{children}</p>}
    </div>
  );
}
