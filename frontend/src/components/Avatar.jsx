// Foto de perfil, ou a inicial do nome num círculo dourado
export default function Avatar({ user, size = 40, className = '' }) {
  const url = user?.avatar_url ?? user?.author_avatar;
  const name = user?.name ?? user?.author_name ?? '?';
  return (
    <div
      className={`shrink-0 rounded-full bg-brilho border-2 border-careca overflow-hidden grid place-items-center font-bold ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {url ? <img src={url} alt="" className="w-full h-full object-cover" /> : name[0]?.toUpperCase()}
    </div>
  );
}
