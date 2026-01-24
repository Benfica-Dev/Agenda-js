// 1. SELETORES
const formCat = document.querySelector("#category-form");
const formTask = document.querySelector("#task-form");
const mainContainer = document.querySelector("#app-container");
const selectCat = document.querySelector("#task-type");

// 2. O ESTADO (Dados)
let categorias = []; 
let filtroStatus = "todas"; 

// 3. FUNÇÕES DE MEMÓRIA (LocalStorage)
function salvarDados() {
    localStorage.setItem("agenda_saas", JSON.stringify(categorias));
}

function carregarDados() {
    const dadosSalvos = localStorage.getItem("agenda_saas");
    if (dadosSalvos) {
        categorias = JSON.parse(dadosSalvos);
        renderizarAgenda(); 
    }
}

// 4. FUNÇÃO DE RENDERIZAÇÃO
function renderizarAgenda() {
    mainContainer.innerHTML = "";

    selectCat.innerHTML = '<option value="" disabled selected>Escolha a categoria</option>';

    categorias.forEach((cat) => {

    const total = cat.tarefas.length;
    const concluidas = cat.tarefas.filter(t => t.concluida).length;
    const textoProgresso = total > 0 ? `(${concluidas}/${total})` : "";

    const secao = document.createElement("section");
        secao.className = "category-section";
       
    secao.innerHTML = `
    <div class="category-header">
        <div class="title-group">
            <h2>${cat.nome}</h2>
            <span class="badge-progresso">${textoProgresso}</span>
        </div>
        <button class="btn-delete-cat" title="Excluir Categoria">X</button>
    </div>
    <ol class="task-list"></ol>
`;
        secao.querySelector(".btn-delete-cat").onclick = () => removerCategoria(cat.id);

        // A PENEIRA (Filtro)
        let tarefasFiltradas = cat.tarefas;

        if (filtroStatus === "pendentes") {
    tarefasFiltradas = cat.tarefas.filter(t => !t.concluida); 
        } else if (filtroStatus === "concluidas") {
    tarefasFiltradas = cat.tarefas.filter(t => t.concluida);  
        }

        const listaOl = secao.querySelector("ol");
        
        tarefasFiltradas.forEach((tarefa) => {
            const indexOriginal = cat.tarefas.indexOf(tarefa);
            
            const li = document.createElement("li");
            const classeEstilo = tarefa.concluida ? "task-done" : "";
            li.className = `task-item ${classeEstilo}`; 

            li.innerHTML = `
                <span style="cursor: pointer;">${tarefa.texto}</span>
                <button class="btn-delete-task">X</button>
            `;

            li.querySelector("span").onclick = () => alternarTarefa(cat.id, indexOriginal);
            li.querySelector(".btn-delete-task").onclick = () => removerTarefa(cat.id, indexOriginal);

            listaOl.appendChild(li);
            
        });

        mainContainer.appendChild(secao);

        const opcao = document.createElement("option");
        opcao.value = cat.id;
        opcao.textContent = cat.nome;
        selectCat.appendChild(opcao);
    });
}

// 5. EVENTOS E LÓGICA
formCat.addEventListener("submit", (e) => {
    e.preventDefault();
    const nomeInput = document.querySelector("#new-category");
    
    const novaCategoria = {
        id: "cat-" + Date.now(),
        nome: nomeInput.value,
        tarefas: []
    };

    categorias.push(novaCategoria);
    nomeInput.value = "";
    
    renderizarAgenda();
    salvarDados();
});

formTask.addEventListener("submit", (e) => {
    e.preventDefault();
    const textoInput = document.querySelector("#task");
    const idSelecionado = selectCat.value;

    const categoriaAlvo = categorias.find(c => c.id === idSelecionado);
    
    if (categoriaAlvo) {
        categoriaAlvo.tarefas.push({
            texto: textoInput.value,
            concluida: false
        });
        
        renderizarAgenda();
        salvarDados();
    }
});

function removerCategoria(id) {
    if(confirm("Deseja realmente excluir esta categoria?")) {
        categorias = categorias.filter(c => c.id !== id);
        renderizarAgenda();
        salvarDados();
    }
}

function removerTarefa(catId, tarefaIndex) {
    const categoria = categorias.find(c => c.id === catId);
    if (categoria) {
        categoria.tarefas.splice(tarefaIndex, 1);
        renderizarAgenda();
        salvarDados();
    }
}

function alternarTarefa(catId, index){
    const categoria = categorias.find(c => c.id === catId);
    if (categoria && categoria.tarefas[index]) {
        categoria.tarefas[index].concluida = !categoria.tarefas[index].concluida;
        renderizarAgenda();
        salvarDados();
    }
}

function mudarFiltro(novoFiltro, botaoClicado) {
   
    filtroStatus = novoFiltro;

    const botoes = document.querySelectorAll('.filter-btn');
    botoes.forEach(btn => btn.classList.remove('active'));

    if (botaoClicado) {
        botaoClicado.classList.add('active');
    }

    renderizarAgenda();
}
// 6. INICIALIZAÇÃO
carregarDados();