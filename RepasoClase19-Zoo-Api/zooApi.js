/*Crea una API REST para gestionar un zoológico . La Api debecumplir las siguientes funciones
1. Permitir obtener una lista de todos los animales
2. Permitir agregar un nuevo animal
3. Permitir actualizar la información de un animal existente mediante su ID
4. Permitir eliminar un animal existente mediante su ID
La Api debe validar que cada animal tenga un nombre (name) y una especie (species).Utiliza un middleware para registrar cada solicitud 
 en la consola
*/
const express = require('express');

// instancia de express
const app = express();
const port = 3000;
// middleware para analizar el cuerpo de la solicitud  en formato JSON
app.use(express.json());

// base de datos en memoria
let animals = [{id: 1, name: 'Leo', species: 'Lion'}
    , {id: 2, name: 'Tina', species: 'Tiger'}
    , {id: 3, name: 'Ellie', species: 'Elephant'}
];
// middleware para registrar cada solicitud en la consola
const requestLogger = (req, res, next) => {
    console.log(`Solicitud: ${req.method} ${req.url}`);
    next();
}
// aplicamos el middleware globalmente
app.use(requestLogger);

// middleware para validar los datos del animales en las solicitudes POST y PUT
const validateAnimal = (req, res, next) => {
    const { name, species } = req.body;// extraemos name y species del cuerpo de la solicitud
    if (!name || !species) {
        return res.status(400).json({ error: 'Los campos name y species son obligatorios' });
    }
    next();
}

// rutas de la API
// 1: Obtener una lista de todos los animales (GET /api/animals
app.get('/', (req, res) => {
    res.status(200).json(animals)
});


// 2: Crear un animal (POST /api/animals)
app.post('/', (req, res) => {
    const { name, species } = req.body; // extraemos name y species del cuerpo de la solicitud
    const newAnimal = { id: animals.length + 1, name, species };
    animals.push(newAnimal);
    res.status(201).json(newAnimal);
});


//3.actualizar un animal (PUT /api/animals/:id)

app.put('/:id', validateAnimal, (req, res) => {
    const { id } = req.params; // extraemos id de los parámetros de la solicitud de la URL
    const { name, species } = req.body; // extraemos name y species del cuerpo de la solicitud
    const animal = animals.find(a => a.id === parseInt(id));// buscamos el animal por su ID
    if (!animal) {
        return res.status(404).json({ error: 'Animal no encontrado' });// si no se encuentra el animal, devolvemos un error 404
    }
    // actualizamos los datos del animal
    animal.name = name;
    animal.species = species;
    res.json(animal);
});

// 4: Eliminar un animal (DELETE /api/animals/:id)

app.delete('/:id', (req, res) => {
    const { id } = req.params; // extraemos id de los parámetros de la solicitud de la URL
    animals = animals.filter(a => a.id !== parseInt(id)); // filtramos el array de animales para eliminar el animal con el ID especificado
    res.status(204).send(); // devolvemos un estado 204 (No Content) para indicar que la eliminación fue exitosa
});

// iniciamos el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});




// 1. Obtener una lista de todos los animales
app.get('/api/animals', (req, res) => {
    res.json(animals);
});

// 2. Agregar un nuevo animal
app.post('/api/animals', validateAnimal, (req, res) => {
    const { name, species } = req.body;
    currentId++;
    const newAnimal = { id: currentId, name, species };
    animals.push(newAnimal);
    res.status(201).json(newAnimal);
});

// 3. Actualizar la información de un animal existente mediante su ID
app.put('/api/animals/:id', validateAnimal, (req, res) => {
    const { id } = req.params;
    const { name, species } = req.body;
    const animal = animals.find(a => a.id === parseInt(id));
    if (!animal) {
        return res.status(404).json({ error: 'Animal no encontrado' });
    }
    animal.name = name;
    animal.species = species;
    res.json(animal);
});

// 4. Eliminar un animal existente mediante su ID
app.delete('/api/animals/:id', (req, res) => {
    const { id } = req.params;
    animals = animals.filter(a => a.id !== parseInt(id));
    res.status(204).send();
});



