function abrirModal() {
    const modal = document.getElementById('modal-add');
    modal.showModal();

    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    const modal = document.getElementById('modal-add');
    modal.close();

    document.body.style.overflow = '';
}

window.onload = function () {
    const container = document.getElementById('container');
    const span = document.getElementById('series');

    const qtd = parseInt(span.textContent);

    for (let i = 0; i < qtd; i++) {
        const p = document.createElement('p');
        p.innerHTML = `
            <input type="text" class="repeticoes vezes" maxlength="2">x
            <input type="text" class="repeticoes" maxlength="3">Kg
        `;
        container.appendChild(p);
    }
};

function novoTreino() {
    const numSeries = document.getElementsByName("numSeries")[0].value
    const treino = document.getElementsByName("treino")[0].value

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
        `;

    ul.appendChild(li);

    const container = li.querySelector('#container');
    gerarRepeticoes(container, numSeries);
    
    fecharModal()
}

function gerarRepeticoes(container, qtd) {
    for (let i = 0; i < qtd; i++) {
        const p = document.createElement('p');
        p.innerHTML = `
            <input type="text" class="repeticoes vezes" maxlength="2">x
            <input type="text" class="repeticoes" maxlength="3">Kg
        `;
        container.appendChild(p);
    }
}
