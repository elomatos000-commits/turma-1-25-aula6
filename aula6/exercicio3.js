const catalagoProdutos = [{
    //Array de objetos
    id: 4321,
    nome: "Celular",
    preco: "R$3500",
    emEstoque: "true", 
},
{
    id: 987,
    nome: "capinha",
    preco: "R$50",
    emEstoque: "true",

},
{
    id: 867,
    nome: "carregador",
    preco: "R$186",
    emEstoque: "true",
}
];

console.log("--- Produtos Disponíveis ---");
for (let produto of catalogoProdutos) {
    if (produto.emEstoque) {
        console.log(`Nome: ${produto.nome}, Preço: R$ ${produto.preço}´)}
    
}