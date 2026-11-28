// Frases engraçadas para carregamentos e estados vazios.
// Para adicionar mais, é só colocar na lista certa.

export const LOADING = [
  'Polindo a cúpula... ✨',
  'Passando cera de carro na careca...',
  'Ajustando o reflexo do sol...',
  'Tirando a poeira da testa estendida...',
  'Calibrando o nível de brilho...',
  'Afiando a navalha...',
  'Carregando a maquininha...',
  'Procurando o último fio rebelde...',
  'Lustrando até ver o próprio reflexo...',
  'Aplicando protetor solar fator 100...',
  'Contando os fios... pronto, zero.',
  'Desembaçando a careca...',
];

export const EMPTY = [
  'Tá mais liso que careca recém-raspada. 🥚',
  'Nada por aqui. Nem um fio.',
  'Vazio igual o pente de um careca. 🪮',
  'Silêncio total. Dá pra ouvir o vento na nuca. 🌬️',
  'Aqui não tem nada, só o reflexo da sua tela. 🪞',
  'Deserto. Tá mais vazio que a gaveta de shampoo de um careca.',
];

export function frase(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// Piadinhas do botão de tema
export const TEMA_ESCURO = [
  'Luz apagada. Agora a sua careca é a lanterna 🔦',
  'Modo careca à noite: o brilho fica por sua conta 🌙',
  'Economizando energia: sua cúpula ilumina a sala ✨',
  'Escureceu! Os vizinhos acham que é a lua 🌕',
];

export const TEMA_CLARO = [
  'Luz acesa! Óculos escuros recomendados 😎',
  'Brilho no talo. Cuidado com o reflexo! ☀️',
  'Acendeu! Teve gente que ficou cega no feed 🕶️',
  'Bom dia, cúpula! Protetor solar fator 100 🧴',
];
