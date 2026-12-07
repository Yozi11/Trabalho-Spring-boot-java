async function carregarProdutosEstoque() {
    const resp = await fetch("/api/produtos");
    const produtos = await resp.json();

    const select = document.getElementById("produto");
    const tbody = document.getElementById("tabela-saldo");
    select.innerHTML = "<option value=''>Selecione...</option>";
    tbody.innerHTML = "";

    produtos.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = `${p.nome} (Saldo: ${p.quantidade})`;
        select.appendChild(opt);

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.nome}</td>
            <td>${p.categoria ? p.categoria.nome : "-"}</td>
            <td>${p.quantidade}</td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById("form-movimentacao").addEventListener("submit", async function(e) {
    e.preventDefault();
    limparMensagem();

    const dados = {
        produto: {
            id: parseInt(document.getElementById("produto").value, 10)
        },
        tipo: document.getElementById("tipo").value,
        quantidade: parseInt(document.getElementById("quantidade").value, 10)
    };

    const resp = await fetch("/api/movimentacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resp.ok) {
        mostrarMensagem("Movimentação registrada e estoque atualizado com sucesso.", "sucesso");
        document.getElementById("quantidade").value = "";
        carregarProdutosEstoque();
    } else {
        const erro = await resp.json();
        mostrarMensagem(erro.erro || "Erro ao registrar movimentação.", "erro");
    }
});

carregarProdutosEstoque();