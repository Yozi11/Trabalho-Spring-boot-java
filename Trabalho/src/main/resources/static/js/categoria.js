async function carregarCategorias() {
    const busca = document.getElementById("campo-busca").value.trim();
    const url = busca ? `/api/categorias?busca=${encodeURIComponent(busca)}` : "/api/categorias";

    const resp = await fetch(url);
    const lista = await resp.json();
    const tbody = document.getElementById("tabela-categorias");
    tbody.innerHTML = "";

    if (lista.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4'>Nenhuma categoria encontrada.</td></tr>";
        return;
    }

    lista.forEach(cat => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${cat.id}</td>
            <td>${cat.nome}</td>
            <td>${cat.descricao || "-"}</td>
            <td>
                <button class="btn btn-editar" onclick="editarCategoria(${cat.id})">Editar</button>
                <button class="btn btn-excluir" onclick="excluirCategoria(${cat.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById("form-categoria").addEventListener("submit", async function(e) {
    e.preventDefault();
    limparMensagem();

    const id = document.getElementById("categoria-id").value;
    const dados = {
        nome: document.getElementById("nome").value.trim(),
        descricao: document.getElementById("descricao").value.trim()
    };

    const url = id ? `/api/categorias/${id}` : "/api/categorias";
    const metodo = id ? "PUT" : "POST";

    const resp = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resp.ok) {
        mostrarMensagem(id ? "Categoria atualizada com sucesso." : "Categoria cadastrada com sucesso.", "sucesso");
        limparFormulario();
        carregarCategorias();
    } else {
        const erro = await resp.json();
        mostrarMensagem(erro.erro || "Erro ao salvar categoria.", "erro");
    }
});

async function editarCategoria(id) {
    const resp = await fetch(`/api/categorias/${id}`);
    if (!resp.ok) return;
    const cat = await resp.json();

    document.getElementById("categoria-id").value = cat.id;
    document.getElementById("nome").value = cat.nome;
    document.getElementById("descricao").value = cat.descricao || "";
    document.getElementById("titulo-form").textContent = "Editar Categoria #" + cat.id;
}

async function excluirCategoria(id) {
    if (!confirm("Deseja realmente excluir esta categoria?")) return;
    limparMensagem();

    const resp = await fetch(`/api/categorias/${id}`, { method: "DELETE" });
    if (resp.ok) {
        mostrarMensagem("Categoria excluída com sucesso.", "sucesso");
        carregarCategorias();
    } else {
        const erro = await resp.json();
        mostrarMensagem(erro.erro || "Erro ao excluir categoria.", "erro");
    }
}

function limparFormulario() {
    document.getElementById("categoria-id").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("titulo-form").textContent = "Nova Categoria";
}

carregarCategorias();