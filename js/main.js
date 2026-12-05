
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const confetti = document.querySelector('.confetti');
    const colors = ['#ef91bd', '#fff2a8', '#9d7bea', '#a7ffee', '#ffffff'];
    if (confetti) {
      for (let i = 0; i < 36; i++) {
        const piece = document.createElement('i');
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[i % colors.length];
        piece.style.setProperty('--fall', `${5 + Math.random() * 5}s`);
        piece.style.setProperty('--delay', `${Math.random() * 5}s`);
        piece.style.setProperty('--drift', `${-80 + Math.random() * 160}px`);
        piece.style.setProperty('--spin', `${Math.random() * 360}deg`);
        confetti.appendChild(piece);
      }
    }

    const titles = ('HAPPY BIRTHDAY, CANTIK! 🎉').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 200); // 1000ms delay
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};