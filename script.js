const surpriseButton = document.getElementById('surpriseButton');
const surpriseMessage = document.getElementById('surpriseMessage');
const confettiLayer = document.getElementById('confettiLayer');

surpriseButton.addEventListener('click', () => {
  const isOpen = surpriseButton.getAttribute('aria-expanded') === 'true';
  const shouldOpen = !isOpen;

  surpriseButton.setAttribute('aria-expanded', String(shouldOpen));
  surpriseMessage.hidden = !shouldOpen;
  surpriseButton.innerHTML = shouldOpen
    ? 'Tutup kejutan <span aria-hidden="true">↑</span>'
    : 'Buka kejutan <span aria-hidden="true">♡</span>';

  if (shouldOpen) {
    launchConfetti();
    surpriseMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

function launchConfetti() {
  const pieces = 54;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < pieces; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = ['#d9789f', '#b49acb', '#e9bd8d', '#f3d9e4', '#ffffff'][i % 5];
    piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    fragment.appendChild(piece);
  }

  confettiLayer.replaceChildren(fragment);
  window.setTimeout(() => confettiLayer.replaceChildren(), 3600);
}
