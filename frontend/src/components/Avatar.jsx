// Foto de perfil, ou a inicial do nome num círculo dourado.
// ring: anel dourado estilo "stories" (true), anel cinza de "já visto" ('visto') ou nada.
// gira: o anel dourado fica girando devagar (destaques não vistos).
export default function Avatar({ user, size = 40, className = '', ring = false, gira = false }) {
  const url = user?.avatar_url ?? user?.author_avatar;
  const name = user?.name ?? user?.author_name ?? '?';

  const foto = (
    <div
      className={`shrink-0 rounded-full bg-ouro overflow-hidden grid place-items-center font-display font-bold text-noite ${ring ? '' : className}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {url ? <img src={url} alt="" className="w-full h-full object-cover" loading="lazy" /> : name[0]?.toUpperCase()}
    </div>
  );
  if (!ring) return foto;

  const espessura = size >= 80 ? 4 : size >= 48 ? 3 : 2;
  return (
    <div className={`relative shrink-0 rounded-full grid place-items-center ${className}`}
      style={{ width: size + espessura * 4, height: size + espessura * 4 }}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full ${ring === 'visto' ? 'bg-careca/15' : 'bg-anel'} ${gira && ring !== 'visto' ? 'animate-girar' : ''}`}
      />
      <span aria-hidden="true" className="absolute rounded-full bg-superficie" style={{ inset: espessura }} />
      <div className="relative">{foto}</div>
    </div>
  );
}
