function abrirConvite() {
  document.querySelector('.open-btn').style.display = 'none';
  document.getElementById('convite').style.display = 'block';
  document.getElementById('bg-music').play();
}

function aceitarConvite() {
  // Esconde convite
  document.getElementById('convite').style.display = 'none';
  // Mostra carta final
  const carta = document.getElementById('cartaFinal');
  carta.style.display = 'block';
  startFireworks();
}

function negarConvite(btn) {
  const x = Math.floor(Math.random() * (window.innerWidth - btn.offsetWidth));
  const y = Math.floor(Math.random() * (window.innerHeight - btn.offsetHeight));
  btn.style.position = 'absolute';
  btn.style.left = x + 'px';
  btn.style.top = y + 'px';
}

function startFireworks() {
  const colors = ['#ff4d6d', '#ff6699', '#ff3366', '#e60050'];
  const fireworksCount = 20;
  let created = 0;

  function createFirework() {
    if (created >= fireworksCount) return;
    created++;
    const firework = document.createElement('div');
    firework.classList.add('firework');
    firework.style.background = colors[Math.floor(Math.random() * colors.length)];
    firework.style.left = Math.random() * window.innerWidth + 'px';
    firework.style.top = Math.random() * window.innerHeight + 'px';
    document.body.appendChild(firework);

    setTimeout(() => {
      firework.remove();
    }, 800);

    setTimeout(createFirework, 150);
  }
  createFirework();
}