//Elementos
    const input = document.querySelector("#task");
    const taskForm = document.querySelector("#task-form");
    const tipo = document.querySelector("#task-type");
    const newCategoryInput = document.querySelector("#new-category");
    const categoryForm = document.querySelector("#category-form");
    const main = document.querySelector("main");

    //Evento: ADICIONAR TAREFAS

    taskForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const texto = input.value;
        if(texto === "") return;
 
        if (!tipo.value) {
            alert("Crie uma categoria antes de adicionar tarefas!");
            return;
        }

        const container = document.querySelector(`#${tipo.value} .task-box`);
        if (!container) return;

        const taskId = Date.now();

        const tarefa = document.createElement("div");
        tarefa.classList.add("task");
        tarefa.dataset.id = taskId;
        //Utilizado no futuro ao criar LocalStorage

        const numero = container.querySelectorAll(".task").length + 1;

        const numeroSpan = document.createElement("span");
        numeroSpan.classList.add("task-number");
        numeroSpan.textContent = numero + ".";

        const textoTarefa = document.createElement("span");
        textoTarefa.classList.add("task-text");
        textoTarefa.textContent = texto;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X"
        deleteBtn.classList.add("delete-task");

        deleteBtn.addEventListener("click", () =>{
            tarefa.remove();
        });

        tarefa.appendChild(numeroSpan);
        tarefa.appendChild(textoTarefa);
        tarefa.appendChild(deleteBtn);

        container.appendChild(tarefa);
        input.value = "";

    });

    //Evento: ADICIONAR CATEGORIAS
    
    categoryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nomeCategoria = newCategoryInput.value.trim();
        if (nomeCategoria === "") return;

        const novaSecao = document.createElement("section");
        const idCategoria = nomeCategoria.replace(/\s+/g, '-');
        novaSecao.id = idCategoria;

        //Melhorar geração de ID depois para evitar duplicatas

        const titulo = document.createElement("h2");
        titulo.textContent = nomeCategoria;

        const container = document.createElement("div");
        container.classList.add("task-box");

        novaSecao.appendChild(titulo);
        novaSecao.appendChild(container);
        main.appendChild(novaSecao);

        const novaOpcao = document.createElement("option");
        novaOpcao.value = idCategoria;
        novaOpcao.textContent = nomeCategoria;
        tipo.appendChild(novaOpcao);

        newCategoryInput.value = "";
    });