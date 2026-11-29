import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const DESPEDIDAS = [
  'Já vai? A careca vai sentir frio sem você. 🥶',
  'Sair agora? O brilho do feed vai cair uns 12%. 📉',
  'Tem certeza? Ninguém vai refletir a luz por aqui. 💡',
  'Vai dormir? Passa um hidratante na cúpula antes. 🧴',
];

// Botão "Sair" com confirmação divertida.
// variante "icone": botão redondo (barra do celular)
// "sidebar": item do menu lateral · "botao": botão normal (página de perfil)
export default function LogoutButton({ variante = 'icone', compacto = false, className = '' }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [aberto, setAberto] = useState(false);
  const [frase, setFrase] = useState(DESPEDIDAS[0]);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [aberto]);

  function abrir() {
    setFrase(DESPEDIDAS[Math.floor(Math.random() * DESPEDIDAS.length)]);
    setAberto(true);
  }

  function sair() {
    setAberto(false);
    logout();
    navigate('/');
  }

  let botao;
  if (variante === 'sidebar') {
    botao = (
      <button onClick={abrir} title="Sair"
        className={`flex items-center gap-4 rounded-2xl p-3 font-medium text-careca/70 transition hover:bg-red-500/10 hover:text-red-600 ${compacto ? 'justify-center' : ''} ${className}`}>
        <LogOut size={24} /> {!compacto && <span className="text-[15px]">Sair</span>}
      </button>
    );
  } else if (variante === 'botao') {
    botao = (
      <button onClick={abrir} className={`btn-ghost hover:!bg-red-500/10 hover:text-red-600 ${className}`}>
        <LogOut size={16} /> Sair
      </button>
    );
  } else {
    botao = (
      <button onClick={abrir} aria-label="Sair da conta" title="Sair"
        className={`w-10 h-10 grid place-items-center rounded-full transition hover:bg-red-500/10 hover:text-red-600 ${className}`}>
        <LogOut size={21} />
      </button>
    );
  }

  // O modal vai para o <body>: a sidebar tem backdrop-blur, que prenderia o "fixed" dentro dela
  const modal = (
    <AnimatePresence>
      {aberto && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center p-4 bg-noite/50 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setAberto(false)}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="sair-titulo"
            className="card w-full max-w-sm text-center !p-6"
            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onClick={(e) => e.stopPropagation()}>
            <motion.div className="text-5xl mb-2" animate={{ rotate: [0, -12, 12, -6, 0] }} transition={{ duration: 0.8 }}>👋</motion.div>
            <h2 id="sair-titulo" className="text-xl font-bold">Sair do baldUp?</h2>
            <p className="text-sm text-careca/70 mt-1">{frase}</p>
            <div className="flex flex-col-reverse sm:flex-row gap-2 mt-5">
              <button onClick={() => setAberto(false)} className="btn-ghost flex-1" autoFocus>Ficar brilhando</button>
              <button onClick={sair} className="btn flex-1 bg-red-600 text-white hover:bg-red-700">
                <LogOut size={16} /> Sair mesmo
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {botao}
      {createPortal(modal, document.body)}
    </>
  );
}
