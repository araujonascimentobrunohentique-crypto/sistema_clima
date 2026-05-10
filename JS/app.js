const APIKey = "37aa3216ed79d456c34d66eccbb7e263";
const botao = document.getElementById("buscar");

botao.addEventListener("click", () => {
    const cidade = document.getElementById("cidade").value;
    if (cidade) {
        BuscarClima(cidade);
    }
});

// O 'async' indica que esta função lida com operações que levam tempo (promessas)
async function BuscarClima(cidade) {
    // Usamos Template Strings (crases) para montar a URL dinâmica com os parâmetros da API
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=${APIKey}&lang=pt_br`;

    try {
        // 'await' pausa a execução até que o servidor responda à requisição HTTP
        const resposta = await fetch(url);

        // Extrai o corpo da resposta e o converte em um objeto literal JS
        const dados = await resposta.json();

        // A API sempre retorna um campo 'cod'. 404 significa que o nome digitado não existe no banco deles
        if (dados.cod === "404") {
            alert("Cidade não encontrada.");
        } else {
            exibirDados(dados);
        }
    } catch (erro) {
        // Trata erros de rede (ex: falta de internet ou servidor fora do ar)
        console.log('Erro ao buscar dados', erro);
    }
}

function exibirDados(dados) {
    const temp = dados.main.temp;
    const corpagina = document.body;

    const cardClima = document.getElementById("card-clima");
    const msgInicial = document.getElementById("mensagem-inicial");

    corpagina.classList.remove("bg-light", "bg-warning", "bg-info", "bg-danger");

    if (temp > 30) {
        corpagina.style.backgroundColor = "orange"
    } else if (temp < 15) {
        corpagina.style.backgroundColor = "lightblue"
    } else {
        corpagina.style.backgroundColor = "#f8f9fa";
    }
    // Math.round remove as casas decimais para a temperatura ficar mais amigável
    document.getElementById("nome-cidade").textContent = `${dados.name}, ${dados.sys.country}`;
    document.getElementById("temp").textContent = Math.round(dados.main.temp);

    // weather é um array, por isso acessamos a primeira posição [0]
    document.getElementById("descricao").textContent = dados.weather[0].description;
    document.getElementById("umidade").textContent = dados.main.humidity;
    document.getElementById("vento").textContent = dados.wind.speed;

    // Manipulação de classes do Bootstrap para trocar o estado visual da tela
    cardClima.classList.remove("d-none");
    msgInicial.classList.add("d-none");
}