// "há 5 min", "há 2 h", "ontem"...
export function timeAgo(date) {
  const diff = (Date.now() - new Date(date).getTime()) / 1000;
  if (diff < 60) return 'agora';
  if (diff < 3600) return `há ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `há ${Math.floor(diff / 3600)} h`;
  if (diff < 172800) return 'ontem';
  if (diff < 604800) return `há ${Math.floor(diff / 86400)} dias`;
  return new Date(date).toLocaleDateString('pt-BR');
}

export function tempoDeCareca(date) {
  if (!date) return 'Não informado';
  const meses = Math.floor((Date.now() - new Date(date + 'T00:00:00')) / (30.44 * 24 * 3600 * 1000));
  if (meses < 1) return 'Careca recém-polido';
  if (meses < 12) return `${meses} ${meses > 1 ? 'meses' : 'mês'} de brilho`;
  const anos = Math.floor(meses / 12);
  return `${anos} ano${anos > 1 ? 's' : ''} de brilho`;
}

export const PREFS = {
  gillete: { label: 'Gillete', emoji: '🪒' },
  maquininha: { label: 'Maquininha', emoji: '⚡' },
  navalha: { label: 'Navalha', emoji: '🔪' },
};

export const REACTIONS = [
  { type: 'brilhou', emoji: '✨', label: 'Brilhou' },
  { type: 'reflexo', emoji: '🪞', label: 'Vi meu reflexo' },
  { type: 'lustrado', emoji: '🧽', label: 'Lustrado' },
  { type: 'cegou', emoji: '😎', label: 'Me cegou' },
  { type: 'vento_na_nuca', emoji: '🌬️', label: 'Vento na nuca' },
];
