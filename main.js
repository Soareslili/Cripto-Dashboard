import { buscarPreco } from "./api.js";

let listaMoedas = document.getElementById('listMoedas');
let campoFiltro = document.getElementById('filtro');
let moedas = [];


function renderizar(dados) {
  listaMoedas.innerHTML = dados
    .map(({ nome, preco }) => `
      <div class="moeda">
        <h2>${nome}</h2>
        <p>Preço: R$ ${preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
      </div>
    `)
    .join('');
}


async function atualizar() {
  try {
    const dados = await buscarPreco();

    moedas = [
      { nome: 'Bitcoin', preco: dados.bitcoin.brl },
      { nome: 'Ethereum', preco: dados.ethereum.brl },
      { nome: 'Cardano', preco: dados.cardano.brl },
      { nome: 'Dogecoin', preco: dados.dogecoin.brl },
      { nome: 'Litecoin', preco: dados.litecoin.brl }
    ];

    renderizar(moedas);
  } catch (err) {
    console.error('Erro ao atualizar:', err);
  }
}


campoFiltro.addEventListener('input', () => {
  const texto = campoFiltro.value.toLowerCase();

  const filtradas = moedas.filter(moeda =>
    moeda.nome.toLowerCase().includes(texto)
  );

  renderizar(filtradas);
});

atualizar();
