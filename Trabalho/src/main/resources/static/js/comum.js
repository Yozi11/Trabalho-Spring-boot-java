function mostrarMensagem(texto, tipo) {
    const el = document.getElementById("mensagem");
    if (!el) return;
    el.textContent = texto;
    el.className = "msg " + tipo;
}

function limparMensagem() {
    const el = document.getElementById("mensagem");
    if (!el) return;
    el.textContent = "";
    el.className = "msg";
}

function formatarMoeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function formatarDataHora(isoString) {
    if (!isoString) return "";
    const data = new Date(isoString);
    return data.toLocaleString("pt-BR");
}

async function sair() {
    await fetch("/logout", { method: "POST" });
    window.location.href = "/login.html?logout=true";
}

async function carregarNomeUsuario() {
    const span = document.getElementById("usuario-logado");
    if (!span) return;
    const resp = await fetch("/api/usuarios/logado");
    if (resp.ok) {
        const user = await resp.json();
        span.textContent = user.nome;
    }
}