import { Link } from 'react-router-dom';

export default function ComingSoon({ title, emoji = '🚧', text = 'Essa careca não tem nada por aqui. Tá liso!' }) {
  return (
    <section className="text-center py-16 flex flex-col items-center gap-4">
      <div className="text-6xl">{emoji}</div>
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="text-careca/70">{text}</p>
      <Link to="/" className="btn-ghost">Voltar ao início</Link>
    </section>
  );
}
