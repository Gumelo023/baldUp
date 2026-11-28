import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

const features = [
  { emoji: '🪒', title: 'Gillete, maquininha ou navalha?', text: 'Encontre carecas com a mesma filosofia de raspagem.' },
  { emoji: '✨', title: 'Nível de brilho', text: 'Mostre o quão polida está sua cúpula. De 1 a 10 (ou 11).' },
  { emoji: '👥', title: 'Comunidades', text: 'Grupos para trocar dicas de protetor solar e piadas de vento.' },
];

export default function Home() {
  return (
    <section className="flex flex-col items-center text-center gap-8 py-8">
      <div className="relative">
        <img src={logo} alt="Logo baldUp" className="w-32 h-32 md:w-40 md:h-40" />
        <span className="absolute -top-2 -right-2 text-3xl animate-reluz">✨</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
        A rede social que <span className="text-brilho drop-shadow-[2px_2px_0_#111]">brilha</span>.
      </h1>
      <p className="max-w-xl text-lg text-careca/80">
        O baldUp é o lugar dos carecas com orgulho. Compartilhe, curta, reaja e encontre gente que
        entende o que é passar protetor solar no topo da cabeça.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/cadastro" className="btn-brilho text-lg">Quero brilhar</Link>
        <Link to="/entrar" className="btn-ghost text-lg">Já tenho conta</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 w-full mt-6">
        {features.map((f) => (
          <div key={f.title} className="card text-left">
            <div className="text-3xl mb-2">{f.emoji}</div>
            <h3 className="font-bold text-lg mb-1">{f.title}</h3>
            <p className="text-sm text-careca/70">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
