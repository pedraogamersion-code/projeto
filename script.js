function publicarNoticia() {
    const titulo = document.getElementById("inputTitulo").value;
    const imagem = document.getElementById("inputImagem").value;
    const conteudo = document.getElementById("inputConteudo").value;

    if (!titulo || !conteudo) {
        alert("Preencha pelo menos título e conteúdo!");
        return;
    }

    document.getElementById("titulo").innerText = titulo;
    document.getElementById("conteudo").innerText = conteudo;
    document.getElementById("imagem").src = imagem;

    const dataAtual = new Date().toLocaleDateString("pt-BR");
    document.getElementById("data").innerText = "Publicado em: " + dataAtual;

    limparFormulario();
}

function limparFormulario() {
    document.getElementById("inputTitulo").value = "";
    document.getElementById("inputImagem").value = "";
    document.getElementById("inputConteudo").value = "";
}
function publicarNoticia() {
    const titulo = document.getElementById("inputTitulo").value;
    const subtitulo = document.getElementById("inputSubtitulo").value;
    const autor = document.getElementById("inputAutor").value;
    const imagem = document.getElementById("inputImagem").value;
    const conteudo = document.getElementById("inputConteudo").value;

    if (!titulo || !conteudo) {
        alert("Preencha título e conteúdo!");
        return;
    }

    document.getElementById("titulo").innerText = titulo;
    document.getElementById("subtitulo").innerText = subtitulo;
    document.getElementById("autor").innerText = autor || "Anônimo";
    document.getElementById("conteudo").innerText = conteudo;
    document.getElementById("imagem").src = imagem;

    const dataAtual = new Date().toLocaleDateString("pt-BR");
    document.getElementById("data").innerText = dataAtual;
}
function mostrarAnalise() {
    document.getElementById("analise").style.display = "block";
}
function resposta(valor) {
    console.log("Usuário acredita:", valor);
}
