/*Ejercicio 10: Obtener Precio de Criptomoneda 
1. Crea un archivo getCryptoPrice.js. 
2. Escribe una función que reciba el símbolo de una criptomoneda (como 
"BTC" para Bitcoin) y realice una solicitud a la API de CoinGecko para 
obtener el precio actual. 
3. Muestra en la consola el nombre de la criptomoneda y su precio en 
dólares. 
Pistas: 
• La URL para obtener el precio es 
https://api.coingecko.com/api/v3/simple/price?ids={crypto_id}&vs_currenc
 ies=usd. 
• Usa el id de la criptomoneda en minúsculas (por ejemplo, bitcoin para 
BTC). */// 


// getCryptoPrice.js

const fetch = require('node-fetch'); // Si estás en Node.js

/**
 * Mapea símbolos comunes a IDs válidos de CoinGecko
 */
const simboloToId = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  USDT: 'tether',
  BNB: 'binancecoin',
  DOGE: 'dogecoin',
  SOL: 'solana',
  ADA: 'cardano',
  XRP: 'ripple',
  DOT: 'polkadot',
  MATIC: 'matic-network'
};

/**
 * Obtiene el precio en USD de una criptomoneda usando CoinGecko
 * @param {string} simbolo - Símbolo de la criptomoneda (ej. "BTC")
 */
async function obtenerPrecioCripto(simbolo) {
  try {
    if (!simbolo || typeof simbolo !== 'string') {
      throw new Error('❌ Debes proporcionar un símbolo válido.');
    }

    const id = simboloToId[simbolo.toUpperCase()];
    if (!id) {
      throw new Error(`❌ El símbolo "${simbolo}" no está mapeado a un ID válido de CoinGecko.`);
    }

    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`❌ Error en la solicitud: ${respuesta.status} ${respuesta.statusText}`);
    }

    const datos = await respuesta.json();
    const precio = datos[id]?.usd;

    if (precio === undefined) {
      throw new Error(`❌ No se pudo obtener el precio para "${simbolo}".`);
    }

    console.log(`💰 Criptomoneda: ${simbolo.toUpperCase()}`);
    console.log(`💵 Precio en USD: $${precio}`);
  } catch (error) {
    console.error(error.message);
  }
}

// --- Ejemplo de uso ---
obtenerPrecioCripto('BTC');
obtenerPrecioCripto('ETH');
obtenerPrecioCripto('DOGE');
obtenerPrecioCripto('XYZ'); // Prueba con un símbolo inválido
obtenerPrecioCripto(''); // Prueba con un símbolo vacío


