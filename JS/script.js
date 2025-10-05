const searchImput = document.getElementById('search'); //aq estou atribuindo à variável/constante "searchInput" o valor do id "search" que está presente no html

//a seguir, o comando fará uma leitura do conteúdo digitado na barra de pesquisa
searchImput.addEventListener('input', (event) => {
    const value = formatString(event.target.value);

    // console.log(formatString(value))
    //agora fará uma array/lista com os itens: conteudo e card
    const cards = document.querySelectorAll('.cards .card');

    // console.log(cards)

    cards.forEach(card =>{
        if(formatString(card.textContent).indexOf(value) !== -1){
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    })
});

//essa função será criada para que a barra de pesquisa consiga processar nomes que estejam tanto 
//tudo em minusculo (toLowerCase)
//quanto anular os espaços desnecessários que estiver antes ou depois da informação digitada
//na barra de pesquisa
function formatString(variavelrecebida) { //aq recebe a variável
    return variavelrecebida
    .toLowerCase()
    .trim();
} 
