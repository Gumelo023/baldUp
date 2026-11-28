import logo from '../assets/logo.svg';

export default function Logo({ size = 40, showText = true }) {
  return (
    <span className="inline-flex items-center gap-2">
      <img src={logo} alt="" width={size} height={size} />
      {showText && (
        <span className="font-display font-extrabold text-2xl tracking-tight">
          bald<span className="text-brilho">Up</span>
        </span>
      )}
    </span>
  );
}
