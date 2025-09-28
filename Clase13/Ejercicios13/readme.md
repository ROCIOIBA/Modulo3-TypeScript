Actividades: 
Ejercicio 1: Consultar Información de una API Pública 
Descripción: 
1. Crea un archivo index.js. 
2. Usando el método fetch en Node.js, realiza una solicitud a la API de Rick 
and Morty. 
3. Extrae el nombre del primer personaje de la respuesta y muéstralo en la 
consola. 
Pistas: 
• Usa fetch(url) para hacer la solicitud y .then(response => response.json()) 
para procesar el JSON. 
• Accede a results[0].name para obtener el nombre del primer personaje. 
Ejercicio 2: Obtener Información de un Pokémon Específico 
Descripción: 
1. Crea un archivo getPokemon.js. 
2. Usando fetch, realiza una solicitud a la API de PokeAPI para obtener 
información sobre el Pokémon "Bulbasaur". 
3. Extrae el nombre y los tipos de Bulbasaur y muestra estos datos en la 
consola. 
Pistas: 
• La URL para Bulbasaur es https://pokeapi.co/api/v2/pokemon/1. 
• Los tipos de Pokémon se encuentran en types dentro de la respuesta. 
Ejercicio 3: Crear un Servicio de Búsqueda de Películas 
Descripción: 
1. Crea un archivo searchMovie.js. 
2. Escribe una función que reciba el título de una película como parámetro, 
realice una solicitud a la API de OMDb y devuelva el título y el año de 
lanzamiento de la primera película que coincida con la búsqueda. 
(Requiere clave de API gratuita). 
3. Llama a esta función pasando un título, y muestra el resultado en la 
consola. 
Pistas: 
• Usa fetch("https://www.omdbapi.com/?s=" + titulo + 
"&apikey=TU_API_KEY") para realizar la solicitud. 
• La respuesta contiene una lista de películas en Search; accede a la primera 
película con Search[0]. 
Ejercicio 4: Obtener Información de un País por Nombre 
1. Crea un archivo getCountry.js. 
2. Escribe una función que reciba el nombre de un país como parámetro, 
realice una solicitud a la API de REST Countries, y devuelva el nombre, 
capital y región del país. 
3. Muestra estos datos en la consola. 
Pistas: 
• La URL para buscar un país es 
https://restcountries.com/v3.1/name/{name}. 
• La respuesta contiene un arreglo; accede al primer objeto con [0] para 
extraer la información. 
Ejercicio 5: Información Meteorológica por Ciudad 
1. Crea un archivo getWeather.js. 
2. Escribe una función que reciba el nombre de una ciudad y realice una 
solicitud a la API de OpenWeatherMap para obtener el clima actual de esa 
ciudad (requiere clave de API gratuita). 
3. Extrae y muestra en la consola la temperatura y la descripción del clima. 
Pistas: 
• Usa fetch("https://api.openweathermap.org/data/2.5/weather?q=" + 
ciudad + "&appid=TU_API_KEY"). 
• La temperatura está en main.temp y la descripción en 
weather[0].description. 
Ejercicio 6: Buscar Canción por Título 
1. Crea un archivo searchSong.js. 
2. Escribe una función que reciba el título de una canción y realice una 
solicitud a la API de iTunes para buscar la canción. 
3. Muestra en la consola el nombre de la canción y el artista. 
Pistas: 
• La URL de búsqueda es 
https://itunes.apple.com/search?term={song_title}&limit=1. 
• La información de la canción se encuentra en el primer resultado del 
arreglo de resultados. 
Ejercicio 7: Obtener Información de un Usuario por ID 
1. Crea un archivo getUser.js. 
2. Usando fetch, realiza una solicitud a la API de JSONPlaceholder para 
obtener la información de un usuario específico. 
3. Extrae y muestra en la consola el nombre, nombre de usuario y correo 
electrónico del usuario. 
Pistas: 
• La URL para buscar un usuario es 
https://jsonplaceholder.typicode.com/users/{id}. 
Ejercicio 8: Lista de Episodios de una Serie 
1. Crea un archivo getEpisodes.js. 
2. Realiza una solicitud a la API de TVMaze para obtener la lista de episodios 
de una serie específica (puedes usar el nombre “Friends” como ejemplo). 
3. Muestra en la consola los nombres de los episodios y sus números de 
temporada. 
Pistas: 
• La URL para obtener episodios es 
https://api.tvmaze.com/singlesearch/shows?q=nombre_de_la_serie&embe
 d=episodes. 
• Los episodios están dentro de _embedded.episodes. 
Ejercicio 9: Buscar GitHub Repositorios por Término 
1. Crea un archivo searchRepo.js. 
2. Escribe una función que reciba un término de búsqueda y realice una 
solicitud a la API de GitHub para obtener repositorios que coincidan con 
el término. 
3. Muestra en la consola el nombre del repositorio y la descripción de los 
primeros cinco resultados. 
Pistas: 
• La URL de búsqueda es 
https://api.github.com/search/repositories?q={query}&per_page=5. 
Ejercicio 10: Obtener Precio de Criptomoneda 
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
BTC).