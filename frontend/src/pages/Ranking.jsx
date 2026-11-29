import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PREFS } from '../utils/format.js';
import Avatar from '../components/Avatar.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

const MEDALHAS = ['🥇', '🥈', '🥉'];
// Ordem visual do pódio: 2º, 1º, 3º
const PODIO = [
  { idx: 1, altura: 'h-24', coroa: '' },
  { idx: 0, altura: 'h-36', coroa: '👑' },
  { idx: 2, altura: 'h-16', coroa: '' },
];

function Podio({ top }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end">
      {PODIO.map(({ idx, altura, coroa }, ordem) => {
        const u = top[idx];
        if (!u) return <div key={idx} />;
        return (
          <Link key={u.id} to={`/perfil/${u.id}`} className="flex flex-col items-center gap-1 min-w-0 group">
            <motion.span className="text-3xl h-9" aria-hidden="true"
              initial={{ y: -30, opacity: 0, rotate: -30 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.9, type: 'spring', stiffness: 300, damping: 12 }}>{coroa}</motion.span>
            <motion.div className="relative" initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: 0.35 + ordem * 0.12, type: 'spring', stiffness: 300, damping: 16 }}
              whileHover={{ scale: 1.08, rotate: -3 }}>
              <Avatar user={u} size={idx === 0 ? 84 : 64} ring gira={idx === 0}
                className={idx === 0 ? 'drop-shadow-[0_0_24px_rgba(245,183,0,0.7)]' : ''} />
              {idx === 0 && <span className="absolute -top-1 -right-1 animate-reluz text-brilho text-xl" aria-hidden="true">✦</span>}
            </motion.div>
            <span className="font-bold text-sm sm:text-base truncate max-w-full group-hover:underline">{u.name}</span>
            <span className="text-xs font-semibold rounded-full bg-brilho/15 px-2 py-0.5">✨ {u.brilhos}</span>
            <motion.div style={{ originY: 1 }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
              transition={{ delay: 0.1 + ordem * 0.12, type: 'spring', stiffness: 120, damping: 14 }}
              className={`reflexo w-full ${altura} rounded-t-2xl bg-ouro grid place-items-center text-3xl font-display font-extrabold shadow-botao`}>
              {MEDALHAS[idx]}
            </motion.div>
          </Link>
        );
      })}
    </div>
  );
}

export default function Ranking() {
  const { user } = useAuth();
  const [period, setPeriod] = useState('geral');
  const [pref, setPref] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setData(null);
    setError('');
    const qs = new URLSearchParams({ period, ...(pref ? { pref } : {}) });
    api(`/ranking?${qs}`).then(setData).catch((e) => setError(e.message));
  }, [period, pref]);

  const chip = (active) => (active ? 'chip-on' : 'chip-off');
  const comBrilho = data?.top.filter((u) => u.brilhos > 0) || [];
  const meFora = data?.me && !comBrilho.some((u) => u.id === data.me.id);

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-5">
      <header className="text-center">
        <motion.div className="text-5xl mb-2" animate={{ rotate: [0, -8, 8, 0], y: [0, -4, 0] }} transition={{ duration: 2.5, repeat: Infinity }} aria-hidden="true">🏆</motion.div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Ranking da careca <span className="titulo-ouro">mais brilhante</span></h1>
        <p className="text-careca/70 mt-1">
          Cada curtida ou reação que você recebe vale 1 brilho. Autocurtida não conta, espertinho.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-2">
        <button className={chip(period === 'geral')} onClick={() => setPeriod('geral')}>Todos os tempos</button>
        <button className={chip(period === 'semana')} onClick={() => setPeriod('semana')}>Últimos 7 dias</button>
      </div>
      <div className="flex flex-wrap justify-center gap-2 text-sm">
        <button className={chip(!pref)} onClick={() => setPref('')}>Todas as lâminas</button>
        {Object.entries(PREFS).map(([k, p]) => (
          <button key={k} className={chip(pref === k)} onClick={() => setPref(k)}>{p.emoji} {p.label}</button>
        ))}
      </div>

      {error && <p className="text-red-600 text-center">{error}</p>}
      {!data && !error && <Loading />}

      {data && comBrilho.length === 0 && (
        <EmptyState>Ninguém brilhou {period === 'semana' ? 'esta semana' : 'ainda'}. Poste algo e seja o primeiro do pódio!</EmptyState>
      )}

      {comBrilho.length > 0 && (
        <>
          <section className="card !pb-0 !pt-6 bg-gradient-to-b from-brilho/10 to-transparent"><Podio top={comBrilho} /></section>

          <ol className="card !p-2 overflow-hidden">
            {comBrilho.map((u, i) => {
              const isMe = u.id === user.id;
              const p = PREFS[u.shave_preference];
              return (
                <motion.li key={u.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + Math.min(i, 12) * 0.04 }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl transition hover:bg-careca/[0.04] ${isMe ? 'bg-brilho/15 ring-1 ring-brilho/40' : ''}`}>
                  <span className="w-8 text-center font-display font-extrabold text-lg shrink-0">
                    {MEDALHAS[u.position - 1] || `${u.position}º`}
                  </span>
                  <Avatar user={u} size={40} />
                  <Link to={`/perfil/${u.id}`} className="flex-1 min-w-0 hover:underline">
                    <span className="font-semibold block truncate">{u.name}{isMe && ' (você)'}</span>
                    <span className="text-xs text-careca/60">{p ? `${p.emoji} ${p.label} · ` : ''}nível {u.shine_level}/10</span>
                  </Link>
                  <span className="font-bold shrink-0 rounded-full bg-careca/[0.05] px-3 py-1 text-sm">✨ {u.brilhos}</span>
                </motion.li>
              );
            })}
          </ol>
        </>
      )}

      {meFora && (
        <p className="card text-center bg-ouro-suave">
          Você está em <b>{data.me.position}º</b> com <b>{data.me.brilhos}</b> brilhos. Bora lustrar essa posição! 🧽
        </p>
      )}
    </div>
  );
}
