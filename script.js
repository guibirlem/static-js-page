document.addEventListener('DOMContentLoaded', () => {
    const vantagens = [
        "reatividade a interface e atualizada automaticamente quando os dados mudam",
        "componentizacao permite construir aplicacoes encapsuladas e reutilizaveis",
        "curva de aprendizado suave facil de aprender para quem ja conhece html css e javascript",
        "excelente performance leve e com um dom virtual otimizado para renderizacoes rapidas",
        "progressivo pode ser adotado em uma parte de um projeto existente ou usado para construir aplicacoes complexas",
        "otima documentacao a documentacao oficial e clara completa e muito elogiada"
    ]
    let indiceAtual = 0; 
    const botaoVantagens = document.getElementById('btn-vantagens');
    botaoVantagens.addEventListener('click', () => {
        alert(vantagens[indiceAtual]);
        indiceAtual++;
        if (indiceAtual >= vantagens.length) {
            indiceAtual = 0;
        }
    })
})
