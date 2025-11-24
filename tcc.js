/* Dados */
let armazens = JSON.parse(localStorage.getItem("armazens")) || [];
let mercadorias = JSON.parse(localStorage.getItem("mercadorias")) || [];

/* Salvar no localStorage */
function salvarDados() {
    localStorage.setItem("armazens", JSON.stringify(armazens));
    localStorage.setItem("mercadorias", JSON.stringify(mercadorias));
}

/* Salvar armazém novo */
document.getElementById("formArmazem").onsubmit = e => {
    e.preventDefault();
    const nome = document.getElementById("armazemNome").value;
    armazens.push(nome);
    document.getElementById("armazemNome").value = "";
    atualizarTabelaArmazens();
};

/* Atualizar lista no select */
function atualizarSelectArmazens() {
    const select = document.getElementById("mercArmazem");
    select.innerHTML = "";
    armazens.forEach((a, i) => {
        const op = document.createElement("option");
        op.value = i;
        op.textContent = a;
        select.appendChild(op);
    });
}

/* Atualizar tabela de armazéns */
function atualizarTabelaArmazens() {
    const tabela = document.getElementById("tabelaArmazens");
    tabela.innerHTML = "";
    armazens.forEach((a, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${a}</td>
            <td><button onclick="excluirArmazem(${i})">Excluir</button></td>
        `;
        tabela.appendChild(tr);
    });
    document.getElementById("totalArmazens").textContent = "Total de Armazéns: " + armazens.length;
    atualizarSelectArmazens();
    salvarDados();
}

/* Mostrar seção da página */
function mostrarSecao(id) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* Excluir armazém */
function excluirArmazem(i) {
    armazens.splice(i, 1);
    mercadorias = mercadorias.filter(m => m.armazem != i);
    mercadorias.forEach(m => { if (m.armazem > i) m.armazem--; });
    atualizarTabelaArmazens();
    atualizarTabelaMercadorias();
}

/* Atualizar tabela de mercadorias */
function atualizarTabelaMercadorias() {
    const tabela = document.getElementById("tabelaMercadorias");
    tabela.innerHTML = "";
    mercadorias.forEach((m, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${m.nome}</td>
            <td>
                <button class="qtd-btn" onclick="alterarQtd(${i}, -1)">-</button>
                ${m.qtd}
                <button class="qtd-btn" onclick="alterarQtd(${i}, 1)">+</button>
            </td>
            <td>${armazens[m.armazem]}</td>
            <td><button onclick="excluirMercadoria(${i})">Excluir</button></td>
        `;
        tabela.appendChild(tr);
    });
    document.getElementById("totalMercadorias").textContent = "Total de Mercadorias: " + mercadorias.length;
    salvarDados();
}

/* Alterar quantidade + ou - */
function alterarQtd(i, valor) {
    mercadorias[i].qtd = Number(mercadorias[i].qtd) + valor;
    if (mercadorias[i].qtd < 0) mercadorias[i].qtd = 0;
    atualizarTabelaMercadorias();
}

/* Salvar mercadoria nova */
document.getElementById("formMercadoria").onsubmit = e => {
    e.preventDefault();
    const nome = document.getElementById("mercNome").value;
    const qtd = Number(document.getElementById("mercQtd").value);
    const arm = Number(document.getElementById("mercArmazem").value);
    mercadorias.push({ nome: nome, qtd: qtd, armazem: arm });
    document.getElementById("mercNome").value = "";
    document.getElementById("mercQtd").value = "";
    atualizarTabelaMercadorias();
};

/* Excluir mercadoria */
function excluirMercadoria(i) {
    mercadorias.splice(i, 1);
    atualizarTabelaMercadorias();
}

/* Iniciar tabelas */
atualizarTabelaArmazens();
atualizarTabelaMercadorias();