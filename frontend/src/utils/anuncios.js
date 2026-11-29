// Anúncios de mentirinha. Todas as marcas são inventadas (paródias),
// nenhuma tem relação com marcas reais.
// cenas: quando existe, o anúncio vira um "comercial" que troca de cena sozinho.
export const ANUNCIOS = [
  {
    id: 'guilhotette',
    marca: 'Guilhotette',
    produto: 'Mach 9 Cúpula Turbo',
    emoji: '🪒',
    slogan: 'O melhor para a careca. Corta até a esperança de cabelo.',
    letrinhas: '*9 lâminas, 0 piedade. Não use no gato.',
    cta: 'Quero 9 lâminas',
    fundo: 'linear-gradient(135deg, #0B1F4B 0%, #1E4FD8 55%, #7DB4FF 100%)',
    tinta: '#FFFFFF',
    cenas: [
      { emoji: '😩', texto: 'Cansado daqueles 3 fios teimosos?' },
      { emoji: '🪒', texto: 'Guilhotette Mach 9: nove lâminas, zero perdão.' },
      { emoji: '✨', texto: 'Brilho de vitrine em uma passada só.' },
      { emoji: '😎', texto: 'Guilhotette. O melhor para a careca.' },
    ],
  },
  {
    id: 'bicudo',
    marca: 'Bicudo',
    produto: 'Lâmina descartável Laranjinha',
    emoji: '🟠',
    slogan: 'Barata, honesta e levemente perigosa.',
    letrinhas: '*Pacote com 5. Você vai usar a mesma por 2 anos.',
    cta: 'Comprar o pacotinho',
    fundo: 'linear-gradient(135deg, #FF7A00 0%, #FFB347 100%)',
    tinta: '#111111',
  },
  {
    id: 'reflexona',
    marca: 'Reflexona',
    produto: 'Desodorante para cúpula 72h',
    emoji: '🧴',
    slogan: 'Não te abandona. Nem no sol do meio-dia.',
    letrinhas: '*Não passe no sovaco, é pra cabeça mesmo.',
    cta: 'Proteger a cúpula',
    fundo: 'linear-gradient(135deg, #0E7C66 0%, #2BD4A4 100%)',
    tinta: '#FFFFFF',
  },
  {
    id: 'suncareca',
    marca: 'SunCareca',
    produto: 'Protetor FPS 100 Cabeção',
    emoji: '☀️',
    slogan: 'Porque careca não é chapa de churrasco.',
    letrinhas: '*Reaplicar a cada 2h ou a cada elogio ao seu brilho.',
    cta: 'Salvar meu cocuruto',
    fundo: 'linear-gradient(135deg, #FFD54D 0%, #FF8A00 100%)',
    tinta: '#111111',
  },
  {
    id: 'nivelo',
    marca: 'Nívelo Men',
    produto: 'Hidratante Cúpula Espelhada',
    emoji: '🪞',
    slogan: 'Brilho nível espelho. Seu reflexo agradece.',
    letrinhas: '*Pode causar ofuscamento em reuniões por vídeo.',
    cta: 'Quero refletir',
    fundo: 'linear-gradient(135deg, #0A2A6B 0%, #2F6BFF 100%)',
    tinta: '#FFFFFF',
  },
  {
    id: 'filips',
    marca: 'Fílips',
    produto: 'ZeroFio Pro 3000',
    emoji: '🔌',
    slogan: 'A máquina que te deixa no zero. Literalmente.',
    letrinhas: '*Pente 0 incluso. Os outros pentes vendidos para quem ainda tem esperança.',
    cta: 'Ligar na tomada',
    fundo: 'linear-gradient(135deg, #111111 0%, #3A3A3A 100%)',
    tinta: '#FFF8E7',
    cenas: [
      { emoji: '💇‍♂️', texto: 'Ir ao barbeiro pra cortar 4 fios?' },
      { emoji: '🔌', texto: 'Fílips ZeroFio Pro 3000. Bzzzzzz.' },
      { emoji: '🥚', texto: 'Resultado: lisinho que nem ovo cozido.' },
      { emoji: '⚡', texto: 'Fílips ZeroFio. Do pente 0 para o brilho 10.' },
    ],
  },
  {
    id: 'desistidil',
    marca: 'Desistidil',
    produto: 'Tratamento anti-esperança',
    emoji: '💊',
    slogan: 'Pare de tentar. Aceite o brilho.',
    letrinhas: '*Efeito colateral: paz interior e economia no xampu.',
    cta: 'Aceitar meu destino',
    fundo: 'linear-gradient(135deg, #6B21A8 0%, #C084FC 100%)',
    tinta: '#FFFFFF',
  },
  {
    id: 'polidor',
    marca: 'Polidor Cúpula Max',
    produto: 'Cera lustra-careca',
    emoji: '✨',
    slogan: 'Da mesma família do lustra-móveis. Só que pra você.',
    letrinhas: '*Não recomendado antes de dirigir de frente pro sol.',
    cta: 'Lustrar agora',
    fundo: 'linear-gradient(135deg, #FFE27A 0%, #F5B700 45%, #E09A00 100%)',
    tinta: '#111111',
  },
];

export const RESPOSTAS_CTA = [
  'Essa marca não existe. Mas o seu brilho sim! ✨',
  'Compra aprovada! Brincadeira, é tudo de mentirinha. 😅',
  'O estoque acabou: os carecas compraram tudo. 🏃‍♂️',
  'Pedido enviado para o endereço: sua imaginação. 📦',
];

export const RESPOSTAS_FECHAR = [
  'Anúncio removido. O departamento de marketing chorou. 😢',
  'Ok, ok. Sem propaganda por enquanto. 🙈',
  'Fechado! Mas a careca continua brilhando. 💡',
];

// Embaralha uma cópia da lista
export function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
