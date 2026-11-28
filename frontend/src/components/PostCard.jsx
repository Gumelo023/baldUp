const REACTIONS = [
  { type: 'brilhou', emoji: '✨', label: 'Brilhou' },
  { type: 'reflexo', emoji: '🪞', label: 'Vi meu reflexo' },
  { type: 'lustrado', emoji: '🧽', label: 'Lustrado' },
  { type: 'cegou', emoji: '😎', label: 'Me cegou' },
  { type: 'vento_na_nuca', emoji: '🌬️', label: 'Vento na nuca' },
];

export default function PostCard({ post }) {
  return (
    <article className="card">
      <header className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-brilho border-2 border-careca grid place-items-center font-bold">
          {post.author_name?.[0] ?? '?'}
        </div>
        <div>
          <p className="font-semibold leading-tight">{post.author_name}</p>
          <p className="text-xs text-careca/60">{new Date(post.created_at).toLocaleString('pt-BR')}</p>
        </div>
      </header>

      {post.content && <p className="whitespace-pre-line mb-3">{post.content}</p>}
      {post.image_url && (
        <img src={post.image_url} alt="" className="rounded-xl border-2 border-careca w-full mb-3" loading="lazy" />
      )}

      <footer className="flex flex-wrap items-center gap-2 text-sm">
        <button className="btn-ghost !px-3 !py-1">💛 {post.likes ?? 0}</button>
        <button className="btn-ghost !px-3 !py-1">💬 {post.comments ?? 0}</button>
        <div className="flex gap-1 ml-auto">
          {REACTIONS.map((r) => (
            <button key={r.type} title={r.label} className="text-xl hover:scale-125 transition">{r.emoji}</button>
          ))}
        </div>
      </footer>
    </article>
  );
}
