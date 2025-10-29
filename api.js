export const MOEDAS = ['bitcoin', 'ethereum', 'cardano', 'dogecoin', 'litecoin'];

const API_URL = 'https://api.coingecko.com/api/v3/simple/price';

export async function buscarPreco() {
  const ids = MOEDAS.join(',');
  const url = `${API_URL}?ids=${ids}&vs_currencies=brl`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Erro ao buscar preços');
    }

    const dados = await response.json();
    return dados; 
  } catch (erro) {
    console.error('Erro ao buscar dados:', erro);
    return {}; 
  }
}
