function abrirModal() {
    const modal = document.getElementById('modal-add');
    modal.showModal();

    requestAnimationFrame(() => {
        modal.classList.add("aberto");
    });

    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    const modal = document.getElementById('modal-add');

    modal.classList.remove("aberto");

    setTimeout(() => {
        modal.close();
    }, 300);

    document.body.style.overflow = '';
}

window.onload = function () {
    const container = document.getElementById('container');
    const span = document.getElementById('series');

    const qtd = parseInt(span.textContent);

    for (let i = 0; i < qtd; i++) {
        const p = document.createElement('p');
        p.innerHTML = `
            <input type="tel" class="repeticoes vezes" maxlength="2">x
            <input type="tel" class="repeticoes" maxlength="3">Kg
        `;
        container.appendChild(p);
    }
};

function novoTreino() {
    var numSeries = document.getElementsByName("numSeries")[0].value
    var treino = document.getElementsByName("treino")[0].value

    const ul = document.getElementById("lista-treinos");

    const li = document.createElement('li');
    li.innerHTML = `
                <h2>${treino}</h2>
                <div>
                    <div>
                        <h3>Séries</h3>
                        <span id="series">${numSeries}
                        </span>
                    </div>
                    <div id="container">
                        <h3>Repetições</h3>
                    </div>
                </div>
                <div class="modifiers">
                   <button onclick="editarItem()">
                        <img src="../img/icons/pencil-square.svg" alt="">
                    </button>
                   <button onclick="apagarItem()">
                        <img src="../img/icons/trash-fill.svg" alt="">
                    </button>
                </div>
        `;

    ul.appendChild(li);

    const container = li.querySelector('#container');
    gerarRepeticoes(container, numSeries);

    fecharModal()

    var numSeries = document.getElementsByName("numSeries")[0].value = ''
    var treino = document.getElementsByName("treino")[0].value = ''

    const main = getComputedStyle(document.documentElement).getPropertyValue('--main-color').trim();
    const newModifiersImgs = li.querySelectorAll('.modifiers button img');

    if (main === 'black') {
        newModifiersImgs.forEach(img => img.style.filter = "invert(1)");
    } else {
        newModifiersImgs.forEach(img => img.style.filter = "none");
    }
}


function gerarRepeticoes(container, qtd) {
    for (let i = 0; i < qtd; i++) {
        const p = document.createElement('p');
        p.innerHTML = `
            <input type="tel" class="repeticoes vezes" maxlength="2">x
            <input type="tel" class="repeticoes" maxlength="3">Kg
        `;
        container.appendChild(p);
    }
}

function mudarTema() {
    const root = document.documentElement;
    const buttonImg = document.querySelector('.buttonTheme img');
    const button = document.querySelector('.buttonTheme');
    const modifiers = document.querySelectorAll('.modifiers button img')

    const main = getComputedStyle(root).getPropertyValue('--main-color').trim();
    const second = getComputedStyle(root).getPropertyValue('--secont-color').trim();

    if (main === 'black') {
        root.style.setProperty('--main-color', 'white');
        root.style.setProperty('--secont-color', 'black');
        buttonImg.src = "../img/icons/sun-fill.svg";
        button.style.filter = "none";
        modifiers.forEach(img => img.style.filter = "none");
    } else {
        root.style.setProperty('--main-color', 'black');
        root.style.setProperty('--secont-color', 'white');
        buttonImg.src = "../img/icons/moon-fill.svg";
        button.style.filter = "invert(1)";
        modifiers.forEach(img => img.style.filter = "invert(1)");
    }
}

function sair() {
    const button = document.getElementById("butaosair")

    button.onclick = () => {
        window.location.href = "../";
    };
}