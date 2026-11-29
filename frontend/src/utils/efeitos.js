import confetti from 'canvas-confetti';

// Efeitos de brilho e confete. Todos respeitam "reduzir movimento" do sistema.
const OURO = ['#F5B700', '#FFD54D', '#FFE27A', '#C99600', '#FFF8E7'];

// Posição (0 a 1) do centro de um elemento na tela, para o confete sair dele
function origem(el) {
  if (!el?.getBoundingClientRect) return { x: 0.5, y: 0.6 };
  const r = el.getBoundingClientRect();
  return { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight };
}

const formas = {};
function formaEmoji(emoji) {
  if (!formas[emoji]) {
    try { formas[emoji] = confetti.shapeFromText({ text: emoji, scalar: 2 }); } catch { formas[emoji] = null; }
  }
  return formas[emoji];
}

// Chuvinha dourada saindo de um botão (curtida, seguir...)
export function brilhar(el, { particulas = 28, espalhar = 70 } = {}) {
  confetti({
    particleCount: particulas,
    spread: espalhar,
    startVelocity: 22,
    gravity: 0.9,
    scalar: 0.8,
    ticks: 120,
    colors: OURO,
    origin: origem(el),
    disableForReducedMotion: true,
    zIndex: 9999,
  });
}

// Confete com o emoji da reação + estrelinhas douradas
export function confeteEmoji(el, emoji) {
  const o = origem(el);
  const forma = formaEmoji(emoji);
  if (forma) {
    confetti({
      shapes: [forma],
      scalar: 2,
      particleCount: 12,
      spread: 80,
      startVelocity: 20,
      gravity: 0.7,
      ticks: 140,
      flat: true,
      origin: o,
      disableForReducedMotion: true,
      zIndex: 9999,
    });
  }
  confetti({
    shapes: ['star'],
    particleCount: 18,
    spread: 100,
    startVelocity: 18,
    scalar: 0.9,
    colors: OURO,
    ticks: 100,
    origin: o,
    disableForReducedMotion: true,
    zIndex: 9999,
  });
}

// Festa grande (post publicado, easter egg do logo)
export function festa() {
  const fim = Date.now() + 900;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors: OURO, disableForReducedMotion: true, zIndex: 9999 });
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors: OURO, disableForReducedMotion: true, zIndex: 9999 });
    if (Date.now() < fim) requestAnimationFrame(frame);
  })();
}
