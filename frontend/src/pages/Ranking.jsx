import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PREFS } from '../utils/format.js';
import Avatar from '../components/Avatar.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

const MEDALHAS = ['🥇', '🥈', '🥉'];
// Ordem visual do pódio: 2º, 1º, 3º
const PODIO = [
  { idx: 1, altura: 'h-20', coroa: '' },
  { idx: 0, altura: 'h-28', coroa: '👑' },
  { idx: 2, altura: 'h-14', coroa: '' },
];

function Podio({ top }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end">
      {PODIO.map(({ idx, altura, coroa }) => {
        const u = top[idx];
        if (!u) return <div key={idx} />;
        return (
          <Link key={u.id} to={`/perfil/${u.id}`} className="flex flex-col items-center gap-1 min-w-0 group">
            <span className="text-2xl h-8" aria-hidden="true">{coroa}</span>
            <div className="relative">
              <Avatar user={u} size={idx === 0 ? 84 : 64} className={idx === 0 ? '!border-4 shadow-[0_0_24px_#F5B700]' : ''} />
              {idx === 0 && <span className="absolute -top-1 -right-1 animate-reluz text-brilho text-xl" aria-hidden="true">✦</span>}
            </div>
            <span className="font-bold text-sm sm:text-base truncate max-w-full group-hover:underline">{u.name}</span>
            <span className="text-xs font-semibold">✨ {u.brilhos} brilhos</span>
            <div className={`w-full ${altura} rounded-t-xl border-2 border-careca bg-brilho grid place-items-center text-2xl font-display font-extrabold`}>
              {MEDALHAS[idx]}
            </div>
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

  const chip = (active) => `px-4 py-1.5 rounded-full font-semibold border-2 border-careca ${active ? 'bg-careca text-creme' : 'hover:bg-careca/10'}`;
  const comBrilho = data?.top.filter((u) => u.brilhos > 0) || [];
  const meFora = data?.me && !comBrilho.some((u) => u.id === data.me.id);

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-5">
      <header className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold">🏆 Ranking da careca mais brilhante</h1>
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
          <section className="card"><Podio top={comBrilho} /></section>

          <ol className="card !p-0 overflow-hidden">
            {comBrilho.map((u) => {
              const isMe = u.id === user.id;
              const p = PREFS[u.shave_preference];
              return (
                <li key={u.id} className={`flex items-center gap-3 px-4 py-3 border-b border-careca/10 last:border-0 ${isMe ? 'bg-brilho/30' : ''}`}>
                  <span className="w-8 text-center font-display font-extrabold text-lg shrink-0">
                    {MEDALHAS[u.position - 1] || `${u.position}º`}
                  </span>
                  <Avatar user={u} size={40} />
                  <Link to={`/perfil/${u.id}`} className="flex-1 min-w-0 hover:underline">
                    <span className="font-semibold block truncate">{u.name}{isMe && ' (você)'}</span>
                    <span className="text-xs text-careca/60">{p ? `${p.emoji} ${p.label} · ` : ''}nível {u.shine_level}/10</span>
                  </Link>
                  <span className="font-bold shrink-0">✨ {u.brilhos}</span>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {meFora && (
        <p className="card text-center">
          Você está em <b>{data.me.position}º</b> com <b>{data.me.brilhos}</b> brilhos. Bora lustrar essa posição! 🧽
        </p>
      )}
    </div>
  );
}
