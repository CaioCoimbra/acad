function abrirModal() {
  const modal = document.getElementById("addTreinoModal");
  modal.showModal();

  requestAnimationFrame(() => {
    modal.classList.add("aberto");
  });

  document.body.style.overflow = "hidden";
}

function fecharModal() {
  const modal = document.getElementById("addTreinoModal");

  modal.classList.remove("aberto");

  setTimeout(() => {
    modal.close();
  }, 300);

  document.body.style.overflow = "";
}

function criarTreino() {
  var nomeTreino = document.getElementsByName("nomeTreino")[0].value;

  section = document.getElementById("buttons");
  addBtn = document.getElementById("addTreinoBtn");

  const button = document.createElement("button");
  button.classList.add("button");
  button.textContent = nomeTreino;

  button.onclick = () => {
    window.location.href = "treinos/";
  };

  section.insertBefore(button, addBtn);

  fecharModal();

  var nomeTreino = document.getElementsByName("nomeTreino")[0].value = ''
}

function mudarTema() {
    const root = document.documentElement;
    const buttonImg = document.querySelector('.buttonTheme img');
    const button = document.querySelector('.buttonTheme');

    const main = getComputedStyle(root).getPropertyValue('--main-color').trim();
    const second = getComputedStyle(root).getPropertyValue('--secont-color').trim();

    if (main === 'black') {
        root.style.setProperty('--main-color', 'white');
        root.style.setProperty('--secont-color', 'black');
        buttonImg.src = "img/icons/sun-fill.svg";
        button.style.filter = "none";
    } else {
        root.style.setProperty('--main-color', 'black');
        root.style.setProperty('--secont-color', 'white');
        buttonImg.src = "img/icons/moon-fill.svg";
        button.style.filter = "invert(1)";
    }
}



