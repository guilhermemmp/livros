const url = "http://localhost:3000/livros";
const container = document.getElementById("container");

// pega o id da URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function buscarPorId() {
    const response = await fetch(`${url}/${id}`);
    const data = await response.json();

    const div = document.createElement("div");
    const nome = document.createElement("h2");
    const imagem = document.createElement("img");
    const descricao = document.createElement("p");
    const preco = document.createElement("p");
    const btnExcluir = document.createElement("button");

    nome.innerText = data.nome;
    descricao.innerText = data.descricao;
    preco.innerText = "R$ " + data.preco;
    imagem.src = data.imagem;

    btnExcluir.innerText = "Excluir";
    btnExcluir.setAttribute("onclick", "fetchExcluir()");

    div.appendChild(nome);
    div.appendChild(imagem);
    div.appendChild(descricao);
    div.appendChild(preco);
    div.appendChild(btnExcluir);

    container.appendChild(div);
}

function fetchExcluir() {
    fetch(`${url}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        alert("Livro excluído com sucesso");
        window.location.href = "../index.html";
    });
}

buscarPorId();