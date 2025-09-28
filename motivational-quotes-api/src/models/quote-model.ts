// Módulo para manejar frases almacenadas en un archivo JSON

import fs from 'fs';// para manejar el sistema de archivos
import path from 'path';// para manejar rutas de archivos
const filePath = path.join(__dirname, '../../database/quotes.json');// ruta al archivo JSON

// Definimos la estructura de una frase
interface Quote {
  id: string;
  text: string;
  author: string;
}

// Clase que encapsula las operaciones relacionadas con las frases
export class QuoteModel {

    // Obtener todas las frases del archivo JSON
  public static getAll(): Quote[] {
    return this.getAllQuotes();
  }
  private static getAllQuotes(): Quote[] {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
return data.quotes;
  }

  // Obtener una frase por su ID 
  public static getById(id: string): Quote | undefined {
    const data = this.getAllQuotes();
    return data.find(quote => quote.id === id);
  }

  // Crear una nueva frase al archivo JSON
  public static addQuote(newQuote: Quote): Quote {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const newId = (data.quotes.length + 1).toString();
    const quote = {...newQuote, id: newId };
    data.quotes.push(quote);
    data.info.totalQuotes += 1;
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return quote;
  }
  // Actualizar una frase existente por su ID

    public static updateQuote(id: string, updateData: Partial<Quote>): Quote | null {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const index = data.quotes.findIndex((quote: Quote) => quote.id === id);
    if (index === -1) {
      return null;
    }
    data.quotes[index] = { ...data.quotes[index], ...updateData };
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return data.quotes[index];

  }


  // Eliminar una frase por su ID

    public static deleteQuote(id: string): boolean {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const index = data.quotes.findIndex((quote: Quote) => quote.id === id);
    if (index === -1) {
      return false;
    }
    data.quotes.splice(index, 1);// eliminar la frase del array
    data.info.totalQuotes -= 1;// actualizar el conteo de frases
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));// guardar los cambios en el archivo
    return true;
  }
}