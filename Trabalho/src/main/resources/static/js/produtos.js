async function carregarSelectCategorias() {
    const resp = await fetch("/api/categorias");
    const categorias = await resp.json();
    const select = document.getElementById("categoria");
    select.innerHTML = "<option value=''>Selecione...</option>";

    categorias.forEach(cat => {
        const opt = document.createElement("option");
        opt.value = cat.id;
        opt.textContent = cat.nome;
        select.appendChild(opt);
    });
}

async function carregarProdutos() {
    const busca = document.getElementById("campo-busca").value.trim();
    const url = busca ? `/api/produtos?busca=${encodeURIComponent(busca)}` : "/api/produtos";

    const resp = await fetch(url);
    const lista = await resp.json();
    const tbody = document.getElementById("tabela-produtos");
    tbody.innerHTML = "";

    if (lista.length === 0) {
        tbody.innerHTML = "<tr><td colspan='7'>Nenhum produto encontrado.</td></tr>";
        return;
    }

    lista.forEach(prod => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${prod.id}</td>
            <td>${prod.nome}</td>
            <td>${prod.categoria ? prod.categoria.nome : "-"}</td>
            <td>${prod.quantidade}</td>
            <td>${formatarMoeda(prod.preco)}</td>
            <td>${prod.usuario ? prod.usuario.nome : "-"}</td>
            <td>
                <button class="btn btn-editar" onclick="editarProduto(${prod.id})">Editar</button>
                <button class="btn btn-excluir" onclick="excluirProduto(${prod.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById("form-produto").addEventListener("submit", async function(e) {
    e.preventDefault();
    limparMensagem();

    const id = document.getElementById("produto-id").value;
    const dados = {
        nome: document.getElementById("nome").value.trim(),
        quantidade: parseInt(document.getElementById("quantidade").value, 10),
        preco: parseFloat(document.getElementById("preco").value),
        categoria: {
            id: parseInt(document.getElementById("categoria").value, 10)
        }
    };

    const url = id ? `/api/produtos/${id}` : "/api/produtos";
    const metodo = id ? "PUT" : "POST";

    const resp = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resp.ok) {
        mostrarMensagem(id ? "Produto atualizado com sucesso." : "Produto cadastrado com sucesso.", "sucesso");
        limparFormulario();
        carregarProdutos();
    } else {
        const erro = await resp.json();
        mostrarMensagem(erro.erro || "Erro ao salvar produto.", "erro");
    }
});

async function editarProduto(id) {
    const resp = await fetch(`/api/produtos/${id}`);
    if (!resp.ok) return;
    const prod = await resp.json();

    document.getElementById("produto-id").value = prod.id;
    document.getElementById("nome").value = prod.nome;
    document.getElementById("quantidade").value = prod.quantidade;
    document.getElementById("preco").value = prod.preco;
    document.getElementById("categoria").value = prod.categoria ? prod.categoria.id : "";
    document.getElementById("titulo-form").textContent = "Editar Produto #" + prod.id;
}

async function excluirProduto(id) {
    if (!confirm("Deseja realmente excluir este produto?")) return;
    limparMensagem();

    const resp = await fetch(`/api/produtos/${id}`, { method: "DELETE" });
    if (resp.ok) {
        mostrarMensagem("Produto excluído com sucesso.", "sucesso");
        carregarProdutos();
    } else {
        const erro = await resp.json();
        mostrarMensagem(erro.erro || "Erro ao excluir produto.", "erro");
    }
}

function limparFormulario() {
    document.getElementById("produto-id").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("titulo-form").textContent = "Novo Produto";
}

carregarSelectCategorias();
carregarProdutos();